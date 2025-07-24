import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Toast from 'react-native-toast-message';

export default function OtpPage() { 


    const navigation = useNavigation();
  const [codeOtp, setCodeOtp] = useState(['', '', '', '']); // tableau de 5 cases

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

  const handleChange = (text, index) => {
    const newOtp = [...codeOtp];
    newOtp[index] = text;
    setCodeOtp(newOtp);
  };

  const sendOtp = async () => {
    const otpValue = codeOtp.join('');
    console.log('OTP envoyé :', otpValue);
    try {
      response = await axios.get(uri)

      if (response.ok && data.token){
          Toast.show({
            type:'success',
            text1:'verification de compte',
            text2 : 'votre compte a ete verifier merci..'
          })

          navigation.navigate('Home')
          return;
      }
      
    }
    catch(err){
        Toast.show({
          type:'error',
          text1:'verification de compte',
          text2:'une erreur lors de la verificationn'

        })
      }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entrez le code OTP envoyer a l'adresse </Text>
      <View style={styles.inputContainer}>
        {codeOtp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.input}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}

      </View>

      <Pressable>


      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 100,
    alignItems: 'center',
    borderRadius:13,
    borderWidth:1,
    borderBlockColor:'white',
    shadowColor:'rgba(0,0,0,0.2)',
    shadowRadius:13,
    shadowOpacity:0.2,
    elevation:5
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#888',
    borderRadius: 8,
    padding: 10,
    textAlign: 'center',
    fontSize: 18,
    width: 62,
    height: 55,
    borderRightColor:'rgba(151, 20, 20, 0.4)',
    marginBottom:20
  },
});
