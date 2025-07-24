import Feather from '@expo/vector-icons/Feather';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';

export default function SignUp() {
  
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passview, setPassview] = useState(false);

  const BASE_URL = 'http://192.168.11.126:8000/api/register';

useEffect(() => {
  const checkToken = async () => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      console.log('Token existant trouvé :', token);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    }
  };

  checkToken();
}, []);

  const handleRegister = async () => {
    if (!email || !password || !passwordConfirm || !nom || !prenom) {
      Toast.show({
        type: 'error',
        text1: 'Erreur',
        text2: 'Veuillez remplir tous les champs',
      });
      return;
    }

    if (password !== passwordConfirm) {
      Toast.show({
        type: 'error',
        text1: 'Erreur',
        text2: 'Les mots de passe ne sont pas identiques',
      });
      return;
    }

    setIsSubmitting(true);
    setLoading(true);

    try {
      console.log('Envoi des données:', { email, nom, prenom, password, passwordConfirm });

      const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          nom,
          prenom,
          password,
          password_confirmation: passwordConfirm, 
        }),
      });

      const data = await response.json();

      console.log('Réponse API:', data);

      if (response.ok && data.token) {
        Toast.show({
          type: 'success',
          text1: 'Inscription réussie',
          text2: 'Bienvenue 👋',
        });
        navigation.navigate('NextSignup');
      } else {
        Toast.show({
          type: 'error',
          text1: 'Erreur',
          text2: data.message || 'Une erreur a été détectée, veuillez réessayer',
        });
      }
    } catch (err) {
      console.error('Erreur lors de la requête:', err);
      Toast.show({
        type: 'error',
        text1: 'Erreur',
        text2: "Une erreur s'est produite. Vérifiez votre connexion.",
      });
    } finally {
      setIsSubmitting(false);
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 100 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.images}>
        <Image
          style={styles.ima}
          source={require('../../../../assets/images/joba.png')}
        />
      </View>

      <View style={styles.loginform}>
        <Text style={styles.t1}>Inscription</Text>

        <Text style={styles.label1}>Nom</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre nom ici"
          value={nom}
          onChangeText={setNom}
        />

        <Text style={styles.label1}>Prénom</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre prénom ici"
          value={prenom}
          onChangeText={setPrenom}
        />

        <Text style={styles.label1}>Adresse E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre adresse email ici"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label1}>Mot de passe</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { paddingRight: 40 }]}
            placeholder="Mot de passe"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!passview}
          />
          <Pressable onPress={() => setPassview(!passview)} style={styles.eyeIcon}>
            <Feather name={passview ? 'eye' : 'eye-off'} size={20} color="gray" />
          </Pressable>
        </View>

        <Text style={styles.label1}>Confirmer mot de passe</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[styles.input, { paddingRight: 40 }]}
            placeholder="Confirmation"
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            secureTextEntry={!passview}
          />
          <Pressable onPress={() => setPassview(!passview)} style={styles.eyeIcon}>
            <Feather name={passview ? 'eye' : 'eye-off'} size={20} color="gray" />
          </Pressable>
        </View>

        <Pressable
          onPress={handleRegister}
          disabled={isSubmitting}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {isSubmitting ? 'En cours...' : 'S’inscrire'}
          </Text>
        </Pressable>

        {loading && (
          <ActivityIndicator size="large" color="#C9963F" style={{ marginTop: 20 }} />
        )}

        <View style={styles.sign}>
          <Text>Vous avez déjà un compte ?</Text>
          <Pressable onPress={() => navigation.navigate('NextSignup')}>
            <Text style={styles.insci}> Connectez-vous</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  images: { alignItems: 'center', marginTop: 10 },
  ima: { width: 140, height: 140, borderRadius: 70 },
  loginform: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#C9963F',
    borderRadius: 20,
    padding: 12,
  },
  t1: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', marginTop: 20 },
  label1: { fontSize: 16, fontWeight: '600', marginHorizontal: 19, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
    marginHorizontal: 19,
    marginBottom: 5,
  },
  passwordContainer: { position: 'relative', marginBottom: 15 },
  eyeIcon: { position: 'absolute', right: 35, top: 20 },
  button: {
    backgroundColor: '#C9963F',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  insci: { color: '#C9963F', marginTop: 5, fontWeight: '600' },
  sign: { padding: 10, alignItems: 'center' },
});
