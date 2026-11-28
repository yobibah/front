import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';
import ProfileCard from '../component/profileCard';
import TopBar from '../component/topBar';
import { Button } from '../component/ui';
import { STORAGE_URL } from '../hooks/useGetFetch';
import { colors, fonts, radius } from '../theme';

type Item = { icon: React.ComponentProps<typeof Feather>['name']; label: string };

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: 'Mon compte',
    items: [
      { icon: 'user', label: 'Modifier mon profil' },
      { icon: 'bell', label: 'Notifications' },
      { icon: 'star', label: 'Mes avis' },
    ],
  },
  {
    title: 'Assistance',
    items: [
      { icon: 'help-circle', label: 'Aide & support' },
      { icon: 'file-text', label: 'Conditions d’utilisation' },
      { icon: 'info', label: 'À propos de Joba' },
    ],
  },
];

const Settings = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    AsyncStorage.getItem('user')
      .then((u) => u && setUser(JSON.parse(u)))
      .catch(() => {});
  }, []);

  const logout = async () => {
    await AsyncStorage.multiRemove(['token', 'user']);
    if (router.canDismiss()) router.dismissAll();
    router.replace('/welcome');
  };

  const confirmLogout = () => {
    if (Platform.OS === 'web') return logout();
    Alert.alert('Déconnexion', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Se déconnecter', style: 'destructive', onPress: logout },
    ]);
  };

  const name = [user?.nom, user?.prenom].filter(Boolean).join(' ') || user?.name || 'Utilisateur Joba';
  const role = user?.typeCompte === 'prestataire' ? `Prestataire${user?.profession ? ' · ' + user.profession : ''}` : 'Client';
  const image =
    user?.profile && user.profile !== 'lolo'
      ? String(user.profile).startsWith('http')
        ? user.profile
        : STORAGE_URL + 'profiles/' + user.profile
      : undefined;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="dark" />
      <TopBar title="Profil" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 4, paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
        <ProfileCard name={name} email={user?.email} role={role} image={image} />

        {GROUPS.map((g) => (
          <View key={g.title}>
            <Text style={styles.groupTitle}>{g.title}</Text>
            <View style={styles.group}>
              {g.items.map((item, i) => (
                <Pressable
                  key={item.label}
                  onPress={() => Toast.show({ type: 'info', text1: item.label, text2: 'Bientôt disponible' })}
                  style={({ pressed }) => [styles.item, i > 0 && styles.itemBorder, pressed && { backgroundColor: colors.bg }]}
                >
                  <View style={styles.itemIcon}>
                    <Feather name={item.icon} size={18} color={colors.primary} />
                  </View>
                  <Text style={styles.itemText}>{item.label}</Text>
                  <Feather name="chevron-right" size={18} color={colors.placeholder} />
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        <Button
          title="Se déconnecter"
          variant="danger"
          onPress={confirmLogout}
          icon={<Feather name="log-out" size={18} color={colors.danger} />}
          style={{ marginTop: 28 }}
        />
        <Text style={styles.version}>Joba · version 1.0.0</Text>
      </ScrollView>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  groupTitle: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: 24,
    marginBottom: 8,
    marginLeft: 4,
  },
  group: { backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 14 },
  itemBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  itemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: { flex: 1, fontFamily: fonts.medium, fontSize: 15, color: colors.text },
  version: { textAlign: 'center', fontFamily: fonts.regular, fontSize: 12, color: colors.placeholder, marginTop: 16 },
});
