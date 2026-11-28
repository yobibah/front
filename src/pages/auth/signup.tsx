import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';
import AuthLayout from '../../component/authLayout';
import { Button, Input } from '../../component/ui';
import { API_URL } from '../../hooks/useGetFetch';
import { colors, fonts } from '../../theme';

export default function SignUp() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async () => {
    if (!nom.trim() || !prenom.trim() || !email.trim() || !password || !passwordConfirm) {
      Toast.show({ type: 'error', text1: 'Champs manquants', text2: 'Veuillez remplir tous les champs' });
      return;
    }
    if (password.length < 8) {
      Toast.show({ type: 'error', text1: 'Mot de passe trop court', text2: '8 caractères minimum' });
      return;
    }
    if (password !== passwordConfirm) {
      Toast.show({ type: 'error', text1: 'Erreur', text2: 'Les mots de passe ne sont pas identiques' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(API_URL + 'register', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          nom: nom.trim(),
          prenom: prenom.trim(),
          password,
          password_confirmation: passwordConfirm,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.ok && data.token) {
        Toast.show({ type: 'success', text1: 'Compte créé', text2: 'Un code vous a été envoyé par e-mail' });
        // Le token est transmis aux étapes suivantes ; il n'est enregistré qu'à la fin
        router.push({ pathname: '/otp', params: { token: data.token, email: email.trim() } });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Inscription impossible',
          text2: data.message || 'Une erreur est survenue, veuillez réessayer',
        });
      }
    } catch {
      Toast.show({ type: 'error', text1: 'Erreur réseau', text2: 'Vérifiez votre connexion internet.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Créer un compte"
      subtitle="Rejoignez la communauté Joba"
      step="Étape 1 / 3"
      onBack={router.canGoBack() ? () => router.back() : undefined}
    >
      <View style={styles.row}>
        <Input label="Nom" icon="user" placeholder="Nom" value={nom} onChangeText={setNom} containerStyle={{ flex: 1 }} />
        <Input label="Prénom" placeholder="Prénom" value={prenom} onChangeText={setPrenom} containerStyle={{ flex: 1 }} />
      </View>
      <Input
        label="Adresse e-mail"
        icon="mail"
        placeholder="exemple@mail.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Input label="Mot de passe" icon="lock" placeholder="8 caractères minimum" value={password} onChangeText={setPassword} password />
      <Input
        label="Confirmer le mot de passe"
        icon="lock"
        placeholder="Retapez le mot de passe"
        value={passwordConfirm}
        onChangeText={setPasswordConfirm}
        password
      />

      <Button title="Continuer" onPress={handleRegister} loading={isSubmitting} style={{ marginTop: 8 }} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Vous avez déjà un compte ?</Text>
        <Pressable onPress={() => router.replace('/login')} hitSlop={8}>
          <Text style={styles.link}> Connectez-vous</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted },
  link: { fontFamily: fonts.bold, fontSize: 14, color: colors.accent },
});
