import AntDesign from '@expo/vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function Welcome({navigation}) {
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);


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


  return (
    <View style={styles.principale}>
      <View >
        <Text style={styles.t1}>Bienvenue</Text>
        <Text style={styles.t2}>Sur</Text>
      </View>

      <Animated.View
        style={[
          styles.images,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
      >
        <Image
          style={styles.ima}
          source={require('../../../assets/images/joba.png')}
        />
      </Animated.View>

      <View>
        <Text style={styles.plaf}>
          la première plateforme de recherche de main d’œuvre 100% burkinabè
        </Text>
      </View>

      <TouchableOpacity style={styles.bouton} onPress={()=>navigation.navigate("Login")}>
        <Text style={styles.btn}>Suivant 
      <AntDesign
      name="arrowright"
      style={styles.icon}
    /> </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  principale: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    height:'100%'

  },
  t1: {
    fontFamily: 'Libre Franklin',
    fontSize: 48,
    fontWeight: 'bold',
    marginTop:-60
    
  },
  t2: {
    fontFamily: 'Libre Franklin',
    fontSize: 23,
    fontWeight: 'bold',
    alignSelf: 'center',
    margin: 12,
  },
  btn: {
    backgroundColor: '#C9963F',
    color: '#fff',
    borderRadius: 12,
      flexDirection: 'row',
    width: 200,
    padding: 15,
    textAlign: 'center',
    marginTop: 50,
    fontWeight: 'bold',
  },
  bouton: {
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  images: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ima: {
    margin: 50,
    width: 188,
    height: 185,
    borderRadius: (188 + 185) / 2,
  },
  plaf: {
    textAlign: 'center',
    fontSize: 17,
    fontStyle: 'italic',
    margin: 12,
  },
  icon: {
  color: '#fff',
  fontSize: 20,
  fontWeight: '900',
},
});
