// src/component/rootStack.js

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import useToken from '../hooks/GetToken';
import Login from '../pages/auth/login';
import NextSignup from '../pages/auth/nextsignup';
import OtpPage from '../pages/auth/otppage';
import signUp from '../pages/auth/signup';
import Home from '../pages/Home';
import PresVous from '../pages/presVous';
import Welcome from '../pages/welcomes';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  const { token, loading } = useToken();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0B2A51" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        title: 'Joba',
        headerStyle: {
          backgroundColor: '#0B2A51',
        },
        headerTitle: () => (
          <View style={{alignItems:'center', alignContent:'center', justifyContent:'center', backgroundColor:'#fff',width:179 ,top:12,borderRadius:10,height:47}}>
            <Text style={{ fontWeight: 'bold', fontSize:23, color: '#000' }}>Joba</Text>
          </View>
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
        headerBackTitle: 'Retour',
        headerBackVisible: false,
        animation: 'slide_from_right',
      }}
    >
      {/* {token ? (
        <Stack.Screen name="Login" component={Login} />
      ) : (
        <Stack.Screen name="welcome" component={Welcome} />
      )}
       */}

      <Stack.Screen name="welcome" component={Welcome} />
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name='signUp' component={signUp}/>
            <Stack.Screen name='NextSignup' component={NextSignup}/>
             <Stack.Screen name='OtpPage' component={OtpPage}/>
              <Stack.Screen name='Home' component={Home}/>
         <Stack.Screen name="PresVous" component={PresVous} />
    </Stack.Navigator>
  );
}
