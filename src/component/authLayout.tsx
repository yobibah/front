import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Feather from '@expo/vector-icons/Feather';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius } from '../theme';

type Props = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  step?: string;
  children: React.ReactNode;
};

// Mise en page commune aux écrans d'authentification
export default function AuthLayout({ title, subtitle, onBack, step, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.primary }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <LinearGradient colors={[colors.primary, colors.primaryLight]} style={[styles.hero, { paddingTop: insets.top + 12 }]}>
          <View style={styles.topRow}>
            {onBack ? (
              <Pressable onPress={onBack} style={styles.back} hitSlop={10}>
                <Feather name="arrow-left" size={20} color={colors.white} />
              </Pressable>
            ) : (
              <View style={{ width: 40 }} />
            )}
            {step ? <Text style={styles.step}>{step}</Text> : null}
          </View>
          <View style={styles.logoWrap}>
            <Image source={require('../../assets/images/joba.png')} style={styles.logo} />
          </View>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </LinearGradient>

        <View style={[styles.sheet, { paddingBottom: insets.bottom + 24 }]}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  hero: { paddingHorizontal: 24, paddingBottom: 48, alignItems: 'center' },
  topRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  step: { fontFamily: fonts.semibold, color: 'rgba(255,255,255,0.75)', fontSize: 13 },
  logoWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 16,
    overflow: 'hidden',
  },
  logo: { width: 84, height: 84 },
  title: { fontFamily: fonts.extrabold, fontSize: 26, color: colors.white, textAlign: 'center' },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  sheet: {
    flex: 1,
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.xl + 4,
    borderTopRightRadius: radius.xl + 4,
    marginTop: -24,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
});
