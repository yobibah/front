import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';
import AuthLayout from '../../component/authLayout';
import { Button, Input } from '../../component/ui';
import { METIERS } from '../../data/metiers';
import { API_URL } from '../../hooks/useGetFetch';
import { colors, fonts, radius } from '../../theme';

type AccountType = 'client' | 'prestataire';

const ACCOUNT_TYPES: { value: AccountType; title: string; desc: string; icon: React.ComponentProps<typeof Feather>['name'] }[] = [
  { value: 'client', title: 'Je cherche', desc: 'un prestataire', icon: 'search' },
  { value: 'prestataire', title: 'Je propose', desc: 'mes services', icon: 'tool' },
];

export default function NextSignup() {
  const { token: signupToken } = useLocalSearchParams<{ token?: string }>();

  const [type, setType] = useState<AccountType>('client');
  const [metier, setMetier] = useState('Plombier');
  const [autre, setAutre] = useState('');
  const [adresse, setAdresse] = useState('');
  const [numero, setNumero] = useState('');
  const [profile, setProfile] = useState('');
  const [profileMeta, setProfileMeta] = useState<{ name: string | null; mimeType: string | null }>({ name: null, mimeType: null });
  const [coords, setCoords] = useState<{ latitude: string; longitude: string } | null>(null);
  const [locStatus, setLocStatus] = useState<'pending' | 'ok' | 'denied'>('pending');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Localisation automatique au montage
  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLocStatus('denied');
          return;
        }
        const loc = await Location.getCurrentPositionAsync({});
        setCoords({ latitude: String(loc.coords.latitude), longitude: String(loc.coords.longitude) });
        setLocStatus('ok');
      } catch {
        setLocStatus('denied');
      }
    })();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5, // garde la photo sous la limite PHP (upload_max_filesize = 2M)
    });
    if (!result.canceled && result.assets.length > 0) {
      const a = result.assets[0];
      setProfile(a.uri);
      setProfileMeta({ name: a.fileName ?? null, mimeType: a.mimeType ?? null });
    }
  };

  const handleSubmit = async () => {
    if (!signupToken) {
      Toast.show({ type: 'error', text1: 'Session expirée', text2: 'Veuillez recommencer l’inscription' });
      router.replace('/signup');
      return;
    }
    const digits = numero.replace(/\D/g, '');
    if (digits.length < 8) {
      Toast.show({ type: 'error', text1: 'Numéro invalide', text2: 'Entrez un numéro à 8 chiffres' });
      return;
    }
    if (type === 'prestataire' && metier === 'Autre' && !autre.trim()) {
      Toast.show({ type: 'error', text1: 'Métier manquant', text2: 'Précisez votre métier' });
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('token', signupToken);
      formData.append('type', type);
      formData.append('adresse', adresse.trim());
      formData.append('numero', digits);
      formData.append('latitude', coords?.latitude ?? '');
      formData.append('longitude', coords?.longitude ?? '');
      if (type === 'prestataire') {
        formData.append('metier', metier);
        if (metier === 'Autre') formData.append('autre', autre.trim());
      }
      if (profile) {
        // Type MIME réel fourni par le sélecteur ("image/jpg" n'existe pas et fait échouer l'envoi sur Android)
        const filename = profileMeta.name || profile.split('/').pop() || 'profile.jpg';
        const ext = (/\.(\w+)$/.exec(filename)?.[1] ?? 'jpg').toLowerCase();
        const mime = profileMeta.mimeType || (ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg');
        formData.append('profile', { uri: profile, name: filename, type: mime } as any);
      }

      // Ne pas fixer Content-Type : fetch ajoute lui-même le "boundary" du multipart
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      const response = await fetch(API_URL + 'registerNex', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: controller.signal,
      }).finally(() => clearTimeout(timer));
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.token) {
        await AsyncStorage.setItem('token', data.token);
        if (data.user) await AsyncStorage.setItem('user', JSON.stringify(data.user));
        Toast.show({ type: 'success', text1: 'Profil complété', text2: 'Bienvenue sur Joba 🎉' });
        if (router.canDismiss()) router.dismissAll();
        router.replace('/(tabs)');
      } else {
        Toast.show({
          type: 'error',
          text1: `Erreur ${response.status}`,
          text2: data.message || 'Le serveur a refusé la requête',
        });
      }
    } catch (err: any) {
      console.warn('registerNex :', API_URL + 'registerNex', err);
      Toast.show({
        type: 'error',
        text1: err?.name === 'AbortError' ? 'Serveur trop lent' : 'Serveur injoignable',
        text2: err?.name === 'AbortError' ? 'Aucune réponse après 20 s' : `${API_URL} — ${err?.message ?? err}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Complétez votre profil"
      subtitle="Quelques informations pour vous mettre en relation"
      step="Étape 3 / 3"
      onBack={router.canGoBack() ? () => router.back() : undefined}
    >
      {/* Photo de profil */}
      <Pressable onPress={pickImage} style={styles.avatarWrap}>
        {profile ? (
          <Image source={{ uri: profile }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarEmpty]}>
            <Feather name="user" size={36} color={colors.placeholder} />
          </View>
        )}
        <View style={styles.camera}>
          <Feather name="camera" size={14} color={colors.white} />
        </View>
      </Pressable>
      <Text style={styles.avatarHint}>{profile ? 'Changer la photo' : 'Ajouter une photo (facultatif)'}</Text>

      {/* Type de compte */}
      <Text style={styles.label}>Vous êtes ici pour…</Text>
      <View style={styles.typeRow}>
        {ACCOUNT_TYPES.map((t) => {
          const active = type === t.value;
          return (
            <Pressable key={t.value} onPress={() => setType(t.value)} style={[styles.typeCard, active && styles.typeCardActive]}>
              <View style={[styles.typeIcon, active && { backgroundColor: colors.primary }]}>
                <Feather name={t.icon} size={18} color={active ? colors.white : colors.primary} />
              </View>
              <Text style={styles.typeTitle}>{t.title}</Text>
              <Text style={styles.typeDesc}>{t.desc}</Text>
              {active ? (
                <View style={styles.check}>
                  <Feather name="check" size={12} color={colors.white} />
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {/* Métier (prestataire uniquement) */}
      {type === 'prestataire' && (
        <>
          <Text style={styles.label}>Votre métier</Text>
          <View style={styles.metiers}>
            {[...METIERS.map((m) => m.label), 'Autre'].map((label) => {
              const active = metier === label;
              return (
                <Pressable key={label} onPress={() => setMetier(label)} style={[styles.metier, active && styles.metierActive]}>
                  <Text style={[styles.metierText, active && { color: colors.white }]}>{label}</Text>
                </Pressable>
              );
            })}
          </View>
          {metier === 'Autre' && (
            <Input icon="briefcase" placeholder="Précisez votre métier" value={autre} onChangeText={setAutre} />
          )}
        </>
      )}

      <Input label="Ville / quartier" icon="map-pin" placeholder="Ex : Ouagadougou, Pissy" value={adresse} onChangeText={setAdresse} />
      <Input
        label="Numéro de téléphone (WhatsApp)"
        icon="phone"
        prefix="+226"
        placeholder="70 00 00 00"
        value={numero}
        onChangeText={setNumero}
        keyboardType="phone-pad"
        maxLength={11}
      />

      <View style={styles.locRow}>
        <Feather
          name={locStatus === 'ok' ? 'check-circle' : locStatus === 'denied' ? 'alert-circle' : 'loader'}
          size={14}
          color={locStatus === 'ok' ? colors.success : locStatus === 'denied' ? colors.danger : colors.textMuted}
        />
        <Text style={styles.locText}>
          {locStatus === 'ok'
            ? 'Position détectée'
            : locStatus === 'denied'
              ? 'Localisation refusée : les résultats proches seront moins précis'
              : 'Détection de votre position…'}
        </Text>
      </View>

      <Button title="Terminer l’inscription" onPress={handleSubmit} loading={isSubmitting} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  avatarWrap: { alignSelf: 'center' },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  avatarEmpty: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  camera: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.bg,
  },
  avatarHint: { textAlign: 'center', fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted, marginTop: 8, marginBottom: 20 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text, marginBottom: 8 },
  typeRow: { flexDirection: 'row', gap: 12, marginBottom: 18 },
  typeCard: {
    flex: 1,
    padding: 14,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  typeCardActive: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  typeIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  typeTitle: { fontFamily: fonts.bold, fontSize: 15, color: colors.text },
  typeDesc: { fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted, marginTop: 2 },
  check: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metiers: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  metier: {
    paddingHorizontal: 14,
    height: 36,
    justifyContent: 'center',
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  metierActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  metierText: { fontFamily: fonts.medium, fontSize: 13, color: colors.text },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 20, marginTop: -4 },
  locText: { flex: 1, fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted },
});
