import React from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import usePostFetch from '../../hooks/usePostFetch';

const BASE_URL = "https://randomuser.me/api/?results=10"; // obtenir 10 utilisateurs

export default function Cat() {
    const { data, error, loading } = usePostFetch({
        url: BASE_URL,
        method: 'GET'
    });

    if (loading) return <ActivityIndicator size="large" color="#0000ff"  />;
    if (error) return <Text style={styles.error}>Erreur : {error}</Text>;
    if (!data || !data.results || data.results.length === 0) return <Text>Aucun utilisateur trouvé</Text>;


 
    return (
        <View> 
            <View style={styles.ouvrier}>
                <Text style={styles.ouvrierSemaine}>Ouvrier de la Semaine</Text>
            </View>
            
        <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            decelerationRate="fast"
            contentContainerStyle={styles.scrollContainer}
        >
           

            {data.results.map((user, index) => (
                <Pressable 
                 android_ripple={{ color: 'lightgray' }}
                  hitSlop={10}
                   key={index}
                >
                <View style={styles.card}>
                    <Image source={{ uri: user.picture.large }} style={styles.image} />
                    <Text style={styles.nom}>Nom : {user.name.last}</Text>
                    <Text style={styles.prenom}>Prénom : { user.name.first}</Text>
                   
                </View>
                </Pressable>
            ))}
        </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        paddingVertical:0,
        paddingHorizontal: 12,
    },
    card: {
        margin:12,
        width: 150,
        height:130,
        marginRight: 15,
        backgroundColor: '#F8F5EF',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
       // justifyContent: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 5,
        elevation: 5
    },
    image: {
        width: 50,
        height: 48,
        borderRadius: 75,
        borderStyle:"dashed",
        borderWidth:1,
        borderColor:'#FFB266'
        
    },
    nom: {
        fontSize: 12,
       
        fontFamily:'koho'
    },
     prenom: {
        fontSize: 12,
        marginBottom: 5,
        fontFamily:'koho'
    },
     email: {
        fontSize: 12,
       
        fontFamily:'koho'
    },

    error: {
        color: 'red',
        textAlign: 'center',
        marginTop: 20
    },
    ouvrier:{
        padding:12,
        alignItems:'center',

    },
    ouvrierSemaine:{
        fontFamily:'koho',
        fontStyle:"normal",
        fontWeight:'bold',
        fontSize:23
    }
});
