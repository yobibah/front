import { BriefcaseBusiness, MapPin, MessageCircle, Phone, Star } from "lucide-react-native";
import React from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { Button, Card, Text } from "react-native-paper";

const width = Dimensions.get("window").width;

const UsersCard = ({ image, nom, prenom, rating, boosted, adresse, travail, onPress1, onpress2 }) => {
  return (
    <Card style={styles.usercard}>
      <View style={styles.container}>
        <View style={styles.imageSection}>
          {boosted && <Text style={styles.boostedBadge}>PRO</Text>}
          {image && <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.npra}>
            <Text style={styles.nomPrenom}>{nom} {prenom}</Text>
            <View style={styles.rating}>
              <Star size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{rating}</Text>
            </View>
          </View>

          {adresse && (
            <View style={styles.adresseContainer}>
              <MapPin size={14} color="#555" />
              <Text style={styles.adresse}>{adresse}</Text>
            </View>
          )}

          {travail && (
            <View style={styles.adresseContainer}>
              <BriefcaseBusiness size={14} color="#555" />
              <Text style={styles.adresse}>{travail}</Text>
            </View>
          )}

          <View style={styles.buttonsContainer}>
            <Button
              mode="contained"
              onPress={onPress1}
              style={[styles.contactButton, { backgroundColor: "#117335" }]}
              icon={() => <MessageCircle size={16} color="#fff" />}
              labelStyle={styles.contactText}
              contentStyle={styles.buttonContent}
            >
              WhatsApp
            </Button>
            <Button
              mode="contained"
              onPress={onpress2}
              style={styles.contactButton}
              icon={() => <Phone size={16} color="#fff" />}
              labelStyle={styles.contactText}
              contentStyle={styles.buttonContent}
            >
              Téléphone
            </Button>
          </View>
        </View>
      </View>
    </Card>
  );
};

export default UsersCard;

const styles = StyleSheet.create({
  usercard: {
    backgroundColor: '#fff',
    width: width,
    borderRadius: 12,
    marginVertical: 10,
    marginHorizontal: 1,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#32B8C8',
  },
  container: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  imageSection: {
    width: 123.33,
    height: 156,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  boostedBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#FFD700',
    color: '#000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: 'bold',
    fontSize: 12,
    zIndex: 2,
  },
  infoSection: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  npra: {
    marginBottom: 6,
  },
  nomPrenom: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#333',
  },
  adresseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  adresse: {
    marginLeft: 6,
    fontSize: 13,
    color: '#555',
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  contactButton: {
    flex: 1,
    borderRadius: 6,
  },
  contactText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  buttonContent: {
    flexDirection: 'row-reverse',
    justifyContent: 'center',
    gap: 6,
  },
});
