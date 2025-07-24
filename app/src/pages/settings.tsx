import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
import React, { useRef, useState } from "react";
import {
    Animated,
    Dimensions,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View
} from "react-native";

import {
    ArrowRight,
    BriefcaseBusiness,
    Flame,
    MapPinHouse,
    PaintBucket,
    Wrench,
    Zap
} from 'lucide-react-native';

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  const [service, setService] = useState('');
  const [adresse, setAdresse] = useState('');

  const widthSc = Dimensions.get('window').width;
  const scrollY = useRef(new Animated.Value(0)).current;

  const navigation = useNavigation();

  const hearderTranslate = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [0, -100],
    extrapolate: 'clamp'
  });

  const prestations = [
  {
    label: 'Électricien',
    Icon: Zap,
    color: '#DB944B',
  },
  {
    label: 'Soudeur',
    Icon: Flame,
    color: '#656f7fff',
  },
  {
    label: 'Décorateur',
    Icon: PaintBucket,
    color: '#ffffffff',
  },
  {
    label: 'Plombier',
    Icon: Wrench,
    color: '#1370b7ff',
  },
];


  const pressed = async () => {
    try {
      console.log("Recherche :", service, adresse);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScrollView
          style={styles.scrollview}
          contentContainerStyle={{ paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
        >
          <LinearGradient
            colors={['#DB944B', '#ffffffff']}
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
                <BriefcaseBusiness color="#8f8d84ff" size={21} style={styles.seeachicon} />
                <TextInput
                  style={styles.input}
                  placeholder="Quel service recherchez-vous ?"
                  value={service}
                  onChangeText={setService}
                />
              </View>

              <View style={styles.inputContainer}>
                <MapPinHouse color="#8f8d84ff" size={21} style={styles.seeachicon} />
                <TextInput
                  style={styles.input}
                  placeholder="Votre adresse"
                  value={adresse}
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

        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
  {prestations.map((item, index) => (
    <Pressable key={index} style={{ marginRight: 16 }}>
      <View style={[styles.boites, { backgroundColor: item.color }]}>
        <View style={[styles.zap, { backgroundColor: "#002f" }]}>
          <item.Icon size={20} color="#fff" />
        </View>
        <Text style={styles.txt}>{item.label}</Text>
      </View>
    </Pressable>
  ))}
</ScrollView>


     <View style={styles.vedette}>
  <Text style={styles.vedettetxt}>Prestataire en Vedette</Text>
  <Pressable onPress={() => navigation.navigate('PresDevous')}>
    <View style={styles.voirPlusContainer}>
      <Text style={styles.voirPlusText}>voir plus</Text>
      <ArrowRight size={16} color="#1370b7ff" style={{ marginLeft: 4 }} />
    </View>
  </Pressable>
</View>


          <View style={styles.prestataire}></View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
} 
export default Settings; 

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    top: 1,
    flex: 1,
  },
  scrollview: {
    backgroundColor: "#fff",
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
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    fontSize: 14,
    flex: 1
  },
  btnrechercher: {
    backgroundColor: "#000",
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
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  boites: {
    width: 120,
    marginTop: 12,
    marginBottom: 10,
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
    padding: 1
  },
  servicetext: {
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "Inter_400Regular"
  },
  txt: {
    fontWeight: "600",
    marginTop: 8
  },

  vedettetxt: {
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "Inter_400Regular"
  },
  prestxt: {},
  viewtxt: {
    alignSelf: 'center',
    marginLeft: 10
  },
  vedette: {
  marginHorizontal: 4,
  marginVertical: 10,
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
}

});
