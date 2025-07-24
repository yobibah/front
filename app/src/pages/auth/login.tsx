import AntDesign from '@expo/vector-icons/AntDesign';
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

export default function Login() {
  const navigation = useNavigation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passview, setPassview] = useState(false);

  const BASE_URL = 'http://192.168.11.126:8000/api/login';

  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      }
    };
    checkToken();
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({
        type: 'error',
        text1: 'Erreur',
        text2: 'Veuillez remplir tous les champs',
      });
      return;
    }

    setIsSubmitting(true);
    setLoading(true);

    try {
      const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
          token: null,
        }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        await AsyncStorage.setItem('token', data.token);
        if (data.user) {
          await AsyncStorage.setItem('user', JSON.stringify(data.user));
        }

        Toast.show({
          type: 'success',
          text1: 'Connexion réussie',
          text2: 'Bienvenue 👋',
          visibilityTime: 2000, // durée en ms
        });

        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Home' }],
          });
        }, 2000);

        return;
      }

      Toast.show({
        type: 'error',
        text1: 'Erreur de connexion',
        text2: data?.message || 'Aucun token reçu. Veuillez réessayer.',
      });
    } catch (err) {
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
      showsVerticalScrollIndicator
    >
      <View style={styles.images}>
        <Image
          style={styles.ima}
          source={require('../../../../assets/images/joba.png')}
        />
      </View>

      <View style={styles.loginform}>
        <Text style={styles.t1}>Connexion</Text>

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

        <Pressable
          onPress={handleLogin}
          disabled={isSubmitting}
          style={styles.button}
        >
          <Text style={styles.buttonText}>
            {isSubmitting ? 'Connexion...' : 'Se connecter'}
          </Text>
        </Pressable>

        {loading && (
          <ActivityIndicator size="large" color="#C9963F" style={{ marginTop: 20 }} />
        )}

        <View style={styles.sign}>
          <Text>Vous n'avez pas de compte ?</Text>
          <Pressable onPress={() => navigation.navigate('signUp')}>
            <Text style={styles.insci}> Inscrivez-vous</Text>
          </Pressable>
          <Text style={styles.trait}></Text>
          <Text style={{ opacity: 0.5 }}> continuer avec </Text>
          <Pressable
            style={styles.google}
            onPress={handleLogin}
            disabled={isSubmitting}
          >
            <AntDesign name="google" size={50} color="black" />
          </Pressable>
        </View>
      </View>

      <Toast /> {/* Important ici si non déclaré ailleurs */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  images: {
    alignItems: 'center',
    marginTop: 10,
  },
  ima: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  loginform: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#C9963F',
    borderRadius: 20,
    padding: 12,
  },
  t1: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    marginTop: 20,
  },
  label1: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 19,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
    marginHorizontal: 19,
    marginBottom: 5,
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 35,
    top: 20,
  },
  button: {
    backgroundColor: '#C9963F',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  insci: {
    color: '#C9963F',
    marginTop: 5,
    fontWeight: '600',
  },
  sign: {
    padding: 10,
    alignItems: 'center',
  },
  trait: {
    borderBottomWidth: 1,
    borderBottomColor: '#C9963F',
    marginVertical: 20,
    width: '80%',
    alignSelf: 'center',
  },
  google: {
    margin: 10,
  },
});
