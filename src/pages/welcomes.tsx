import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Animated, Image, StyleSheet, Text, useAnimatedValue, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button } from '../component/ui';
import { colors, fonts, radius } from '../theme';

const FEATURES: { icon: React.ComponentProps<typeof Feather>['name']; text: string }[] = [
  { icon: 'search', text: 'Trouvez un artisan qualifié en quelques secondes' },
  { icon: 'map-pin', text: 'Des professionnels près de chez vous' },
  { icon: 'message-circle', text: 'Contact direct par WhatsApp ou téléphone' },
];

export default function Welcome() {
  const insets = useSafeAreaInsets();
  const scale = useAnimatedValue(0.7);
  const fade = useAnimatedValue(0);
  const slide = useAnimatedValue(30);

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
      ]),
      Animated.timing(slide, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]).start();
  }, [scale, fade, slide]);

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryLight]}
      style={[styles.container, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 24 }]}
    >
      <StatusBar style="light" />

      <View style={styles.top}>
        <Animated.View style={[styles.logoWrap, { opacity: fade, transform: [{ scale }] }]}>
          <Image source={require('../../assets/images/joba.png')} style={styles.logo} />
        </Animated.View>
        <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
          <Text style={styles.title}>Bienvenue sur Joba</Text>
          <Text style={styles.tagline}>
            La première plateforme de mise en relation{'\n'}avec la main d’œuvre 100% burkinabè
          </Text>
        </Animated.View>
      </View>

      <Animated.View style={{ opacity: fade, transform: [{ translateY: slide }] }}>
        <View style={styles.features}>
          {FEATURES.map((f) => (
            <View key={f.icon} style={styles.feature}>
              <View style={styles.featureIcon}>
                <Feather name={f.icon} size={18} color={colors.accent} />
              </View>
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          ))}
        </View>

        <Button
          title="Commencer"
          variant="accent"
          onPress={() => router.push('/signup')}
          icon={<Feather name="arrow-right" size={18} color={colors.white} />}
        />
        <Button
          title="J’ai déjà un compte"
          variant="ghost"
          onPress={() => router.push('/login')}
          style={{ marginTop: 8 }}
        />
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between' },
  top: { alignItems: 'center' },
  logoWrap: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.white,
    overflow: 'hidden',
    marginBottom: 28,
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  logo: { width: '100%', height: '100%' },
  title: { fontFamily: fonts.extrabold, fontSize: 30, color: colors.white, textAlign: 'center' },
  tagline: {
    fontFamily: fonts.regular,
    fontSize: 15,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },
  features: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: radius.lg,
    padding: 16,
    gap: 14,
    marginBottom: 24,
  },
  feature: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(201,150,63,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: { flex: 1, fontFamily: fonts.medium, fontSize: 14, color: colors.white },
});
