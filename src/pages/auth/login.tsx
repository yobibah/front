import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';
import AuthLayout from '../../component/authLayout';
import { Button, Input } from '../../component/ui';
import { API_URL } from '../../hooks/useGetFetch';
import { colors, fonts } from '../../theme';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Toast.show({ type: 'error', text1: 'Champs manquants', text2: 'Veuillez remplir tous les champs' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(API_URL + 'login', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password, token: null }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.token) {
        await AsyncStorage.setItem('token', data.token);
        if (data.user) await AsyncStorage.setItem('user', JSON.stringify(data.user));

        Toast.show({ type: 'success', text1: 'Connexion réussie', text2: 'Bienvenue 👋' });
        if (router.canDismiss()) router.dismissAll();
        router.replace('/(tabs)');
        return;
      }

      Toast.show({
        type: 'error',
        text1: 'Connexion impossible',
        text2: data?.message || 'Email ou mot de passe incorrect.',
      });
    } catch {
      Toast.show({ type: 'error', text1: 'Erreur réseau', text2: 'Vérifiez votre connexion internet.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Connexion"
      subtitle="Heureux de vous revoir ! Connectez-vous pour continuer."
      onBack={router.canGoBack() ? () => router.back() : undefined}
    >
      <Input
        label="Adresse e-mail"
        icon="mail"
        placeholder="exemple@mail.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <Input
        label="Mot de passe"
        icon="lock"
        placeholder="Votre mot de passe"
        value={password}
        onChangeText={setPassword}
        password
        onSubmitEditing={handleLogin}
      />

      <Pressable
        style={styles.forgot}
        onPress={() => Toast.show({ type: 'info', text1: 'Bientôt disponible' })}
      >
        <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
      </Pressable>

      <Button title="Se connecter" onPress={handleLogin} loading={isSubmitting} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Vous n’avez pas de compte ?</Text>
        <Pressable onPress={() => router.replace('/signup')} hitSlop={8}>
          <Text style={styles.link}> Inscrivez-vous</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgot: { alignSelf: 'flex-end', marginTop: -4, marginBottom: 20 },
  forgotText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted },
  link: { fontFamily: fonts.bold, fontSize: 14, color: colors.accent },
});
