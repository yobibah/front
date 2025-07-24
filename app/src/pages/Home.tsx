import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import { ArrowRight, Wrench, Zap } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { Text, TextInput } from 'react-native-paper';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ChargementPage from '../component/chargement';
import ServiceCard from "../component/servicecard";
import UsersCard from '../component/usersCard';

export default function Home() {
  const [service, setService] = useState('');
  const [adresse, setAdresse] = useState('');
  const [usersData, setUsersData] = useState(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();
  const [userName, setUserName] = useState('');

  const [loading, setLoading] = useState(true);

  const headerTranslate = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, -100],
    extrapolate: 'clamp'
  });

  const message = encodeURIComponent("Bonjour, je suis intéressé par vos services.");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // useEffect(() => {
  //   const fetchUsers = async () => {
  //     try {
  //       const token = await AsyncStorage.getItem('token');
  //       if (!token) {
  //         navigation.navigate('LoginScreen');
  //         return;
  //       }

  //       const response = await fetch('http://192.168.11.126:8000/usersData', {
  //         method: 'GET',
  //         headers: {
  //           'Content-Type': 'application/json',
  //           'Authorization': `Bearer ${token}`
  //         }
  //       });

  //       if (!response.ok) {
  //         console.log('Erreur HTTP:', response.status);
  //         return;
  //       }

  //       const data = await response.json();
  //       setUsersData(data);
  //     } catch (err) {
  //       console.log('Erreur fetch users:', err);
  //     }
  //   };
  //   fetchUsers();
  // }, [navigation]);



  useEffect(() => {
    const loadUsers = async () => {
      const usersjs = await AsyncStorage.getItem('user');
      if (usersjs) {
        setUsersData(JSON.parse(usersjs))
      }

    }

    loadUsers();
  }, []);

  if (!usersData) {
    return <ChargementPage />;
  }
  if (loading) {
    return <ChargementPage />;
  }

  const services = [
    { label: "Électricité", color: "#F0F8FF", bgclor: "#007BFF", Icon: Zap, Iconcolor: "#fff" },
    { label: "Plomberie", color: "#FFF0F5", bgclor: "#FF1493", Icon: Wrench, Iconcolor: "#fff" },
    { label: "Assistance", color: "#F5FFFA", bgclor: "#28a745", Icon: Wrench, Iconcolor: "#fff" },
  ];

  // Exemple fixe des utilisateurs pour affichage si usersData est null
  const defaultUsers = [
    {
      id: '1',
      name: 'Thomas Dubois',
      profession: 'Plombier',
      rating: 4.9,
      reviews: 127,
      location: 'Ouagadougou-Karpala',
      imageUrl: 'https://www.goafricaonline.com/media/cache/resolve/w400/uploads/media/category/0003/38/63fcded454dc5-plomberie-sanitaires.jpg',
      boosted: true,
      phone: '64981938'
    },
    {
      id: '2',
      name: 'Ilboudo Rasmane',
      profession: 'Decorateur',
      rating: 4.7,
      reviews: 98,
      location: 'Lyon',
      imageUrl: 'https://lefaso.net/IMG/jpg/0f2e74e6-c5cb-40d2-a97b-edb8f6240b14.jpg',
      boosted: true,
      phone: '67890987'
    },
    {
      id: '3',
      name: 'Kabore Ousmane',
      profession: 'Soudeur',
      rating: 3.3,
      reviews: 112,
      location: 'Marseille',
      imageUrl: 'https://c8.alamy.com/compfr/2f7r1t6/homme-dans-la-scene-de-rue-dans-le-village-du-malawi-avec-soudage-brut-definir-2f7r1t6.jpg',
      price: '45€/h',
      boosted: false,
    },
    {
      id: '4',
      name: 'Kinda Pascal',
      profession: 'Ferailleur',
      rating: 5.3,
      reviews: 112,
      location: 'Marseille',
      imageUrl: 'https://www.leforem.be/content/dam/leforemhe/fr/images/images-info-m%C3%A9tiers/Fotolia_81081267_M.jpg',
      price: '45€/h',
      phone: '67890987',
      boosted: true,
    },
  ];

  const data = defaultUsers;

  const pressed = () => {
    console.log("Recherche :", service, adresse);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollview}
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
       
            <Text style={styles.welcomeText}>Bienvenue {usersData.email} 👋</Text>
          

          <LinearGradient
            colors={['#0B2A51', '#32B8C8']}
            style={styles.enHaut}
          >
            <View style={styles.tpcon}>
              <Text style={styles.tp}>
                Trouvez le prestataire idéal{'\n'}pour vos besoins
              </Text>
              <Text style={styles.jobaconnect}>
                Joba vous connecte avec des professionnels{'\n'}qualifiés près de chez vous
              </Text>
            </View>

            <View style={styles.seeach}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  theme={{ colors: { primary: '#0B2A51', outline: '#0B2A51' } }}
                  value={service}
                  mode='outlined'
                  label='Quel service recherchez-vous'
                  onChangeText={setService}
                  left={<TextInput.Icon icon='briefcase-outline' />}
                />

                <TextInput
                  style={styles.input}
                  label='Votre adresse'
                  theme={{ colors: { primary: '#0B2A51', outline: '#0B2A51' } }}
                  mode='outlined'
                  value={adresse}
                  left={<TextInput.Icon icon="map-marker" />}
                  onChangeText={setAdresse}
                />
              </View>

              <Pressable style={styles.btnrechercher} onPress={pressed}>
                <Text style={styles.btntext}>Rechercher</Text>
              </Pressable>
            </View>
          </LinearGradient>

          <View style={styles.service}>
            <Text style={styles.servicetext}>Service populaire</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ padding: 16 }}>
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                label={service.label}
                color={service.color}
                bgclor={service.bgclor}
                Icon={service.Icon}
                Iconcolor={service.Iconcolor}
                onPress={() => console.log("Appui sur", service.label)}
              />
            ))}
          </ScrollView>

          <View style={styles.vedette}>
            <Text style={styles.vedettetxt}>Prestataire en Vedette</Text>
            <Pressable onPress={() => navigation.navigate('Pres de vous')}>
              <View style={styles.voirPlusContainer}>
                <Text style={styles.voirPlusText}>voir plus</Text>
                <ArrowRight size={16} color="#1370b7ff" style={{ marginLeft: 4 }} />
              </View>
            </Pressable>
          </View>

          <View style={styles.prestataire}></View>

          <SafeAreaView style={{ flex: 1 }}>
            <FlatList
              data={data}
              keyExtractor={(item) => item.id.toString()}
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => console.log(item.id)}
                >
                  <UsersCard
                    image={item.imageUrl}
                    nom={item.name}
                    // prenom={item.prenom} // pas dans les données, à supprimer ou ajouter si besoin
                    rating={item.rating}
                    boosted={item.boosted}
                    adresse={item.location}
                    travail={item.profession}
                    onPress1={() => Linking.openURL(`https://wa.me/${item.phone}?text=${message}`)}
                    onPress2={() => Linking.openURL(`tel:${item.phone}`)}
                  />
                </TouchableOpacity>
              )}
            />
          </SafeAreaView>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
    top: 1,
    flex: 1,
  },
  scrollview: {
    backgroundColor: "#fff",
    width: width,
  },
  enHaut: {
    width: "97.5%",
    height: 400,
    padding: 20,
    marginTop: 10,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    marginHorizontal: 4,
  },
  tp: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    alignSelf: 'center'
  },
  tpcon: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  },
  jobaconnect: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 20,
  },
  seeach: {
    gap: 10,
  },
  input: {
    marginVertical: 8,
    backgroundColor: '#fff',
    height: 50,
    borderRadius: 8,
    fontSize: 16,
    width: '90%'
  },
  btnrechercher: {
    backgroundColor: "#0B2A51",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btntext: {
    color: "#fff",
    fontWeight: "bold",
  },
  seeachicon: {
    marginRight: 8,
  },
  inputContainer: {
    backgroundColor: '#fff',
    width: '100%',
    alignItems: 'center',
    borderRadius: 8,
    elevation: 2,
    padding: 10
  },
  boites: {
    width: 120,
    marginTop: 12,
    marginBottom: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
    elevation: 5,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  zap: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    backgroundColor: "#959392ff",
    marginBottom: 10,
    width: 48,
    height: 48,
  },
  service: {
    margin: 10,
    marginLeft: 4,
    padding: 1,
    gap: 12
  },
  servicetext: {
    fontSize: 20,
    fontWeight: "bold",

  },
  txt: {
    fontWeight: "600",
    marginTop: 8
  },
  vedettetxt: {
    fontSize: 20,
    fontWeight: "bold",

  },
  prestxt: {},
  viewtxt: {
    alignSelf: 'center',
    marginLeft: 10
  },
  vedette: {

    padding: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  voirPlusContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  voirPlusText: {
    fontSize: 14,
    color: "#1370b7ff",
    fontWeight: "600"
  },
  welcome: {

    padding: 2,
    borderRadius: 1,

  },
  welcomeText: {
    fontSize: 16,
    alignSelf: 'center'

  },
});
