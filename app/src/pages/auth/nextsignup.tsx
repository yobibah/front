import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';


import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import Toast from 'react-native-toast-message';

export default function NextSignup() {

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

  const navigation = useNavigation();

  const [type, setType] = useState('Client');
  const [metier, setMetier] = useState('Plombier');
  const [adresse, setAdresse] = useState('');
  const [longitude, setLongitude] = useState('');
  const [latitude, setLatitude] = useState('');
  const [profile, setProfile] = useState('');
  const [numero, setNumero] = useState('');
  const [prenom, setPrenom] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageN, setImageN]= useState('');
  const [autre,setAutre]= useState('');

  const BASE_URL = 'https://ton-backend-url.com/api/register'; // 🔁 à remplacer

  // useEffect → localisation automatique au montage
  useEffect(() => {
    const getLocation = async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert("Permission refusée pour accéder à la localisation.");
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      setLatitude(location.coords.latitude.toString());
      setLongitude(location.coords.longitude.toString());

      console.log(latitude,longitude)
    };
    getLocation();
  }, []);

  // Ouvrir galerie et choisir image
const sendImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 4],
    quality: 1,
  });

  if (!result.canceled && result.assets.length > 0) {
    const uri = result.assets[0].uri;
    const filename = uri.split('/').pop();

    setProfile(uri);
    setImageN(filename); // 👌 maintenant imageN contiendra le nom de l’image
  }
};


  // Envoi des données avec image
  const handleLogin = async () => {
    if (!type || (type === 'Travailleurs' && !metier)) {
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
      const formData = new FormData();
      formData.append('type', type);
      formData.append('metier', metier);
      formData.append('adresse', adresse);
      formData.append('longitude', longitude);
      formData.append('latitude', latitude);
      formData.append('prenom', prenom);
      formData.append('numero', numero);
      formData.append('autre',autre)
    

      if (profile) {
        const filename = profile.split('/').pop();
        const ext = /\.(\w+)$/.exec(filename ?? '')?.[1] ?? 'jpg';
        const mime = `image/${ext}`;
        formData.append('profile', {
          uri: profile,
          name: filename,
          type: mime,
        });
      }

      const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.token) {
        navigation.navigate('');
      } else {
        Toast.show({
          type: 'error',
          text1: 'Erreur',
          text2: data.message || 'Une erreur est survenue',
        });
      }
    } catch (err) {
      console.error(err);
      Toast.show({
        type: 'error',
        text1: 'Erreur',
        text2: "Une erreur s'est produite",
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
        <Image style={styles.ima}  source={require('../../../../assets/images/joba.png')}/>
      </View>

      <View style={styles.loginform}>
        <Text style={styles.t1}>Inscription</Text>

        <Text style={styles.label1}>Votre type de compte</Text>
        <Picker selectedValue={type} onValueChange={setType}>
          <Picker.Item label="Client" value="Client" />
          <Picker.Item label="Travailleur" value="Travailleurs" />
        </Picker>

        {type !== 'Client' && (
          <>
            <Text style={styles.label1}>Votre métier</Text>
            <Picker selectedValue={metier} onValueChange={setMetier}>
              <Picker.Item label="Plombier" value="Plombier" />
              <Picker.Item label="Soudeur" value="Soudeur" />
              <Picker.Item label="Électricien" value="Électricien" />
              <Picker.Item label="autre" value="autre" />
            </Picker>

            
          </>
        )}

        {metier ==='autre' &&(
          
          <>
          
           <Text style={styles.label1}>votre metier ici</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre metier"
          value={autre}
          onChangeText={setAutre}
        />
          </>
        )}
        <Text style={styles.label1}>Nom</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre nom ici"
          value={prenom}
          onChangeText={setPrenom}
        />

        <Text style={styles.label1}>Adresse de résidence</Text>
        <TextInput
          style={styles.inputAdresse}
          placeholder="Votre ville de résidence"
          value={adresse}
          onChangeText={setAdresse}
        />

        <Text style={styles.label1}>Numéro de téléphone</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre numéro"
          value={numero}
          onChangeText={setNumero}
          keyboardType="numeric"
        />

        <Pressable onPress={sendImage} style={styles.button}>
          <Text style={styles.buttonText}>
            {isSubmitting ? 'Chargement...' : 'Choisir une image'}
          </Text>
       
        </Pressable>

            {profile && (
        <Image
          source={{ uri: profile }}
          style={styles.image}
        />
      
      )}
      <Text>  : {imageN}</Text>
        <Pressable onPress={handleLogin} disabled={isSubmitting} style={styles.button}>
          <Text style={styles.buttonText}>
            {isSubmitting ? 'Envoi...' : 'Suivant'}
          </Text>
        </Pressable>

        {loading && (
          <ActivityIndicator size="large" color="#C9963F" style={{ marginTop: 20 }} />
        )}

        <View style={styles.sign}>
          <Text>Vous avez déjà un compte ?</Text>
          <Pressable onPress={() => navigation.navigate('')}>
            <Text style={styles.insci}> Connectez-vous</Text>
          </Pressable>
        </View>
      </View>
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
  inputAdresse: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
    marginHorizontal: 19,
    marginBottom: 5,
    width: 180,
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
  image: {
  width: 100,
  height: 100,
  borderRadius: 8,
  alignSelf: 'center',
  marginVertical: 10,
},

});
