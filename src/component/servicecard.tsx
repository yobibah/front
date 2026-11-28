import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, shadow } from '../theme';

type Props = {
  label: string;
  Icon: React.ComponentType<{ size?: number; color?: string }>;
  color: string; // couleur de l'icône
  bg: string; // fond de la pastille
  onPress?: () => void;
};

const ServiceCard = ({ label, Icon, color, bg, onPress }: Props) => (
  <Pressable
    onPress={onPress}
    style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.97 }], opacity: 0.9 }]}
  >
    <View style={[styles.iconWrap, { backgroundColor: bg }]}>
      <Icon size={22} color={color} />
    </View>
    <Text style={styles.label} numberOfLines={1}>
      {label}
    </Text>
  </Pressable>
);

export default ServiceCard;

const styles = StyleSheet.create({
  card: {
    width: 96,
    paddingVertical: 14,
    marginRight: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    alignItems: 'center',
    ...shadow,
  },
  iconWrap: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  label: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text, paddingHorizontal: 6 },
});
