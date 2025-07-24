import React from 'react';
import { StyleSheet } from 'react-native';
import { Card, Text, TouchableRipple } from 'react-native-paper';

const ServiceCard = ({ label, color, bgclor, Icon, Iconcolor, onPress }) => {
  return (
    <TouchableRipple onPress={onPress} style={{ marginRight: 16 }} borderless rippleColor="rgba(0, 0, 0, .1)">
      <Card style={[styles.boites, { backgroundColor: color }]}>
        <Card.Content style={styles.content}>
          <Card style={[styles.zap, { backgroundColor: bgclor }]}>
            <Card.Content style={styles.iconWrapper}>
              <Icon size={20} color={Iconcolor} />
            </Card.Content>
          </Card>
          <Text style={styles.txt}>{label}</Text>
        </Card.Content>
      </Card>
    </TouchableRipple>
  );
};

export default ServiceCard;

const styles = StyleSheet.create({
  boites: {
    width: 115.33,
    height: 115,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    marginBottom:1
  
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
  },
  zap: {
    marginBottom: 8,
    padding: 6,
    borderRadius: 50,
    elevation: 2,
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  txt: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});
