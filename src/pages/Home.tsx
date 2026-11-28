import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ServiceCard from '../component/servicecard';
import { Button, Input, SectionHeader } from '../component/ui';
import UsersCard from '../component/usersCard';
import { DEMO_WORKERS, METIERS, normalizeWorker, Worker } from '../data/metiers';
import { callPhone, openWhatsApp } from '../hooks/contact';
import { API_URL } from '../hooks/useGetFetch';
import { colors, fonts, radius } from '../theme';

const STEPS = [
  { icon: 'search', title: 'Recherchez', text: 'le service dont vous avez besoin' },
  { icon: 'users', title: 'Comparez', text: 'les profils et les avis' },
  { icon: 'message-circle', title: 'Contactez', text: 'directement le prestataire' },
] as const;

export default function Home() {
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState<any>(null);
  const [service, setService] = useState('');
  const [adresse, setAdresse] = useState('');
  const [featured, setFeatured] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('user')
      .then((u) => u && setUser(JSON.parse(u)))
      .catch(() => {});
  }, []);

  const loadFeatured = useCallback(async () => {
    try {
      const res = await fetch(API_URL + 'prestataire-vedette', { headers: { Accept: 'application/json' } });
      const data = await res.json();
      const list: Worker[] = (data.users ?? []).map(normalizeWorker);
      setFeatured(list.length ? list : DEMO_WORKERS.filter((w) => w.boosted));
    } catch {
      // Serveur injoignable : on affiche des exemples
      setFeatured(DEMO_WORKERS.filter((w) => w.boosted));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chargement asynchrone au montage
    loadFeatured();
  }, [loadFeatured]);

  const firstName = user?.prenom || user?.nom || user?.name || '';
  const initial = (firstName || user?.email || '?')[0]?.toUpperCase();

  const search = (params: { service?: string; adresse?: string }) => router.navigate({ pathname: '/(tabs)/pres-vous', params });

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 32 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadFeatured();
            }}
            tintColor={colors.white}
          />
        }
      >
        {/* En-tête + recherche */}
        <LinearGradient colors={[colors.primary, colors.primaryLight]} style={[styles.hero, { paddingTop: insets.top + 16 }]}>
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.hello}>Bonjour{firstName ? `, ${firstName}` : ''} 👋</Text>
              <Text style={styles.heroTitle}>Trouvez le bon prestataire{'\n'}près de chez vous</Text>
            </View>
            <Pressable style={styles.avatar} onPress={() => router.navigate('/(tabs)/profil')}>
              <Text style={styles.avatarText}>{initial}</Text>
            </Pressable>
          </View>
        </LinearGradient>

        <View style={styles.searchCard}>
          <Input
            icon="briefcase"
            placeholder="Quel service recherchez-vous ?"
            value={service}
            onChangeText={setService}
            containerStyle={{ marginBottom: 10 }}
          />
          <Input
            icon="map-pin"
            placeholder="Votre quartier ou ville"
            value={adresse}
            onChangeText={setAdresse}
            containerStyle={{ marginBottom: 12 }}
          />
          <Button
            title="Rechercher"
            onPress={() => search({ service: service.trim(), adresse: adresse.trim() })}
            icon={<Feather name="search" size={18} color={colors.white} />}
          />
        </View>

        <View style={styles.body}>
          {/* Services */}
          <SectionHeader title="Services populaires" action="Tout voir" onAction={() => search({})} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.servicesRow}>
          {METIERS.map((m) => (
            <ServiceCard key={m.label} label={m.label} Icon={m.Icon} color={m.color} bg={m.bg} onPress={() => search({ service: m.label })} />
          ))}
        </ScrollView>

        <View style={styles.body}>
          {/* Prestataires en vedette */}
          <SectionHeader title="Prestataires en vedette" action="Voir plus" onAction={() => search({})} />
          {loading ? (
            <ActivityIndicator color={colors.primary} style={{ marginVertical: 24 }} />
          ) : (
            featured.slice(0, 4).map((w) => (
              <UsersCard
                key={w.id}
                image={w.imageUrl}
                nom={w.name}
                rating={w.rating}
                boosted={w.boosted}
                adresse={w.location}
                travail={w.profession}
                onPress1={() => openWhatsApp(w.phone)}
                onPress2={() => callPhone(w.phone)}
              />
            ))
          )}

          {/* Comment ça marche */}
          <SectionHeader title="Comment ça marche ?" />
          <View style={styles.steps}>
            {STEPS.map((s, i) => (
              <View key={s.title} style={styles.step}>
                <View style={styles.stepIcon}>
                  <Feather name={s.icon} size={18} color={colors.accent} />
                </View>
                <Text style={styles.stepTitle}>
                  {i + 1}. {s.title}
                </Text>
                <Text style={styles.stepText}>{s.text}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 20, paddingBottom: 70, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start' },
  hello: { fontFamily: fonts.medium, fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  heroTitle: { fontFamily: fonts.extrabold, fontSize: 23, color: colors.white, marginTop: 6, lineHeight: 30 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarText: { fontFamily: fonts.bold, fontSize: 18, color: colors.white },
  searchCard: {
    marginHorizontal: 20,
    marginTop: -50,
    padding: 16,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    shadowColor: '#0B2A51',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  body: { paddingHorizontal: 20 },
  servicesRow: { paddingHorizontal: 20, paddingBottom: 8, paddingTop: 2 },
  steps: { flexDirection: 'row', gap: 10 },
  step: { flex: 1, backgroundColor: colors.surface, borderRadius: radius.lg, padding: 12 },
  stepIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stepTitle: { fontFamily: fonts.bold, fontSize: 13, color: colors.text },
  stepText: { fontFamily: fonts.regular, fontSize: 11, color: colors.textMuted, marginTop: 2, lineHeight: 15 },
});
