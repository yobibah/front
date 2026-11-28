import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Toast from 'react-native-toast-message';
import AuthLayout from '../../component/authLayout';
import { Button } from '../../component/ui';
import { API_URL } from '../../hooks/useGetFetch';
import { colors, fonts, radius } from '../../theme';

const LENGTH = 4;
const RESEND_DELAY = 60;

async function post(path: string, body: object) {
  const res = await fetch(API_URL + path, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, data };
}

// Étape 2 de l'inscription : vérification du code envoyé par e-mail
export default function OtpPage() {
  const { token, email } = useLocalSearchParams<{ token?: string; email?: string }>();

  const [code, setCode] = useState<string[]>(Array(LENGTH).fill(''));
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_DELAY);
  const refs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleChange = (text: string, index: number) => {
    const digits = text.replace(/\D/g, '');
    const next = [...code];
    if (digits.length > 1) {
      // Collage d'un code complet
      digits.slice(0, LENGTH).split('').forEach((d, i) => (next[i] = d));
      setCode(next);
      refs.current[Math.min(digits.length, LENGTH) - 1]?.focus();
      return;
    }
    next[index] = digits;
    setCode(next);
    if (digits && index < LENGTH - 1) refs.current[index + 1]?.focus();
  };

  const handleKey = (key: string, index: number) => {
    if (key === 'Backspace' && !code[index] && index > 0) refs.current[index - 1]?.focus();
  };

  const verify = async () => {
    if (!token) {
      Toast.show({ type: 'error', text1: 'Session expirée', text2: 'Veuillez recommencer l’inscription' });
      return router.replace('/signup');
    }
    const value = code.join('');
    if (value.length < LENGTH) {
      Toast.show({ type: 'error', text1: 'Code incomplet', text2: `Entrez les ${LENGTH} chiffres` });
      return;
    }
    setSubmitting(true);
    try {
      const { ok, data } = await post('verify-otp', { token, code: value });
      if (ok && data.success) {
        Toast.show({ type: 'success', text1: 'E-mail vérifié' });
        router.replace({ pathname: '/next-signup', params: { token } });
      } else {
        Toast.show({ type: 'error', text1: 'Vérification échouée', text2: data.message || 'Code incorrect' });
        setCode(Array(LENGTH).fill(''));
        refs.current[0]?.focus();
      }
    } catch {
      Toast.show({ type: 'error', text1: 'Erreur réseau', text2: 'Vérifiez votre connexion internet.' });
    } finally {
      setSubmitting(false);
    }
  };

  const resend = async () => {
    if (!token || countdown > 0) return;
    try {
      const { ok, data } = await post('send-otp', { token });
      Toast.show(ok ? { type: 'success', text1: 'Nouveau code envoyé' } : { type: 'error', text1: 'Erreur', text2: data.message });
      if (ok) setCountdown(RESEND_DELAY);
    } catch {
      Toast.show({ type: 'error', text1: 'Erreur réseau' });
    }
  };

  return (
    <AuthLayout
      title="Vérifiez votre e-mail"
      subtitle={`Entrez le code à ${LENGTH} chiffres envoyé${email ? ' à\n' + email : ''}`}
      step="Étape 2 / 3"
      onBack={router.canGoBack() ? () => router.back() : undefined}
    >
      <View style={styles.row}>
        {code.map((digit, i) => (
          <TextInput
            key={i}
            ref={(r) => {
              refs.current[i] = r;
            }}
            style={[styles.box, digit ? styles.boxFilled : null]}
            keyboardType="number-pad"
            maxLength={i === 0 ? LENGTH : 1}
            value={digit}
            autoFocus={i === 0}
            textContentType="oneTimeCode"
            onChangeText={(t) => handleChange(t, i)}
            onKeyPress={({ nativeEvent }) => handleKey(nativeEvent.key, i)}
          />
        ))}
      </View>

      <Button title="Vérifier" onPress={verify} loading={submitting} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Vous n’avez rien reçu ?</Text>
        <Pressable onPress={resend} disabled={countdown > 0} hitSlop={8}>
          <Text style={[styles.link, countdown > 0 && { color: colors.placeholder }]}>
            {countdown > 0 ? ` Renvoyer (${countdown}s)` : ' Renvoyer'}
          </Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginBottom: 28 },
  box: {
    width: 60,
    height: 64,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.text,
  },
  boxFilled: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted },
  link: { fontFamily: fonts.bold, fontSize: 14, color: colors.accent },
});
