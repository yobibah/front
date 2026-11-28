// import { Platform, StyleSheet, Text, View } from 'react-native';
// import MapView, { Marker } from 'react-native-maps';

// const GoogleMap = () => {
//   if (Platform.OS === 'web') {
//     return (
//       <View style={styles.webContainer}>
//         <Text>La carte n'est pas disponible sur le Web.</Text>
//       </View>
//     );
//   }

//   return (
//     <MapView
//       style={styles.map}
//       region={{
//         latitude: 12.36056,
//         longitude: -1.46476,
//         latitudeDelta: 0.015,
//         longitudeDelta: 0.0121,
//       }}
//     >
//       <Marker
//         coordinate={{
//           latitude: 12.36056,
//           longitude: -1.46476,
//         }}
//         title="Ma position"
//         description="Je suis ici"
//       />

//       <Marker
//         coordinate={{
//           latitude: 11.0,
//           longitude: -1.46476,
//         }}
//         title="Ma position"
//         description="Je suis moi"
    
//       />
//     </MapView>
//   );
// };

// export default GoogleMap;

// const styles = StyleSheet.create({
//   map: {
//     flex: 1,
//   },
//   webContainer: {

//     width:200,
//     height:200,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });
