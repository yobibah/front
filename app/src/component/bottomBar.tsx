import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Text, View } from 'react-native'; // CORRECT !
import Home from '../pages/Home';
import PresVous from '../pages/presVous';
import Settings from '../pages/settings';

const Tab = createBottomTabNavigator();

export default function BottomTab() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Accueil') iconName = 'home-outline';
          else if (route.name === 'Parametres') iconName = 'settings-outline';
          else if (route.name === 'Pres de vous') iconName = 'paper-plane-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#023574ff',
        tabBarInactiveTintColor: 'gray',

        headerShown: true,
   
        headerStyle: {
          backgroundColor: '#0B2A51',
        },

        headerTitle: () => (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#fff',
              width: 179,
              borderRadius: 10,
              height: 47,
            }}
          >
            <Text style={{ fontWeight: 'bold', fontSize: 23, color: '#000' }}>
              Joba
            </Text>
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
      })}
    >
      <Tab.Screen name="Accueil" component={Home} />
      <Tab.Screen name="Pres de vous" component={PresVous} />
      <Tab.Screen name="Parametres" component={Settings} />
      {/* Ajoute d’autres tabs si besoin */}
    </Tab.Navigator>
  );
}
