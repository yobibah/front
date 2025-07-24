

// import React from 'react';
// import RootStack from './src/component/rootStack';

// export default function App() {
//   return (
   
//       <RootStack />
    
//   );
// }
import Toast from 'react-native-toast-message';

import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import BottomTab from './src/component/bottomBar';
import RootStack from './src/component/rootStack';


export default function App() {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('token');
        setToken(storedToken);
      } catch (e) {
        console.log('Erreur AsyncStorage:', e);
      } finally {
        setLoading(false);
      }
    };
    checkToken();
  }, []);

  if (loading) {
    return (
      <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
        <ActivityIndicator size="large" color="#DB944B" />
      </View>
    );
  }

return (
  <>
    {token ? <BottomTab /> : <RootStack />}
    <Toast />
  </>
);
}

