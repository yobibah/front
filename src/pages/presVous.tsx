import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import ChargementPage from '../component/chargement';
import TopBar from '../component/topBar';
import { Chip, Input } from '../component/ui';
import UsersCard from '../component/usersCard';
import { DEMO_WORKERS, METIERS, normalizeWorker, Worker } from '../data/metiers';
import { callPhone, openWhatsApp } from '../hooks/contact';
import { API_URL } from '../hooks/useGetFetch';
import { colors, fonts, radius } from '../theme';

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

const PresVous = () => {
  const params = useLocalSearchParams<{ service?: string; adresse?: string }>();
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState('');
  const [metier, setMetier] = useState<string | null>(null);

  // Paramètres envoyés depuis l'accueil (recherche ou service populaire) :
  // on met à jour les filtres pendant le rendu quand ils changent
  const paramsKey = `${params.service ?? ''}|${params.adresse ?? ''}`;
  const [appliedKey, setAppliedKey] = useState<string | null>(null);
  if (paramsKey !== appliedKey) {
    setAppliedKey(paramsKey);
    const match = METIERS.find((m) => params.service && normalize(m.label) === normalize(params.service));
    setMetier(match ? match.label : null);
    setQuery(match ? params.adresse ?? '' : [params.service, params.adresse].filter(Boolean).join(' '));
  }

  const load = useCallback(async () => {
    try {
      const token = (await AsyncStorage.getItem('token')) ?? '';
      const res = await fetch(API_URL + 'prestataire', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (res.status === 404) {
        setWorkers([]);
        setDemo(false);
      } else if (res.ok && Array.isArray(data.users)) {
        setWorkers(data.users.map(normalizeWorker));
        setDemo(false);
      } else throw new Error();
    } catch {
      setWorkers(DEMO_WORKERS);
      setDemo(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chargement asynchrone au montage
    load();
  }, [load]);

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    return workers.filter((w) => {
      if (metier && normalize(w.profession) !== normalize(metier)) return false;
      const hay = normalize(`${w.name} ${w.profession} ${w.location}`);
      return words.every((word) => hay.includes(word));
    });
  }, [workers, query, metier]);

  if (loading) return <ChargementPage message="Recherche des prestataires…" />;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="dark" />
      <TopBar
        title="Près de vous"
        subtitle={`${results.length} prestataire${results.length > 1 ? 's' : ''} disponible${results.length > 1 ? 's' : ''}`}
      />

      <View style={{ paddingHorizontal: 20 }}>
        <Input
          icon="search"
          placeholder="Nom, métier, quartier…"
          value={query}
          onChangeText={setQuery}
          clearButtonMode="while-editing"
          containerStyle={{ marginBottom: 12 }}
        />
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Chip label="Tous" active={!metier} onPress={() => setMetier(null)} />
          {METIERS.map((m) => (
            <Chip key={m.label} label={m.label} active={metier === m.label} onPress={() => setMetier(metier === m.label ? null : m.label)} />
          ))}
        </ScrollView>
      </View>

      {demo ? (
        <View style={styles.demo}>
          <Feather name="wifi-off" size={14} color={colors.accent} />
          <Text style={styles.demoText}>Serveur injoignable : affichage d’exemples</Text>
        </View>
      ) : null}

      <FlatList
        data={results}
        keyExtractor={(w) => w.id}
        contentContainerStyle={{ padding: 20, paddingTop: 12, flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              load();
            }}
            tintColor={colors.primary}
          />
        }
        renderItem={({ item }) => (
          <UsersCard
            image={item.imageUrl}
            nom={item.name}
            rating={item.rating}
            boosted={item.boosted}
            adresse={item.location}
            travail={item.profession}
            onPress1={() => openWhatsApp(item.phone)}
            onPress2={() => callPhone(item.phone)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Feather name="search" size={28} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>Aucun prestataire trouvé</Text>
            <Text style={styles.emptyText}>Essayez un autre métier ou élargissez votre recherche.</Text>
          </View>
        }
      />
    </View>
  );
};

export default PresVous;

const styles = StyleSheet.create({
  chips: { paddingHorizontal: 20 },
  demo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 20,
    marginTop: 12,
    padding: 10,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
  },
  demoText: { fontFamily: fonts.medium, fontSize: 12, color: colors.accent },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 48 },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  emptyText: { fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted, marginTop: 4, textAlign: 'center' },
});
