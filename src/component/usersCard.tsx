import { BadgeCheck, MapPin, MessageCircle, Phone, Star } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, shadow } from '../theme';

type Props = {
  image?: string;
  nom: string;
  prenom?: string;
  rating?: number | null;
  boosted?: boolean;
  adresse?: string;
  travail?: string;
  onPress?: () => void;
  onPress1?: () => void; // WhatsApp
  onPress2?: () => void; // Téléphone
};

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

const UsersCard = ({ image, nom, prenom, rating, boosted, adresse, travail, onPress, onPress1, onPress2 }: Props) => {
  const [imgError, setImgError] = useState(false);
  const fullName = [nom, prenom].filter(Boolean).join(' ');

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.95 }]}>
      <View style={styles.row}>
        <View>
          {image && !imgError ? (
            <Image source={{ uri: image }} style={styles.avatar} onError={() => setImgError(true)} />
          ) : (
            <View style={[styles.avatar, styles.avatarFallback]}>
              <Text style={styles.initials}>{initials(fullName)}</Text>
            </View>
          )}
          {boosted ? (
            <View style={styles.pro}>
              <Text style={styles.proText}>PRO</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.info}>
          <View style={styles.nameRow}>
            <Text style={styles.name} numberOfLines={1}>
              {fullName}
            </Text>
            {boosted ? <BadgeCheck size={16} color={colors.teal} /> : null}
          </View>

          {travail ? (
            <View style={styles.job}>
              <Text style={styles.jobText}>{travail}</Text>
            </View>
          ) : null}

          <View style={styles.metaRow}>
            {rating != null ? (
              <View style={styles.meta}>
                <Star size={14} color={colors.star} fill={colors.star} />
                <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
              </View>
            ) : (
              <Text style={styles.newText}>Nouveau</Text>
            )}
            {adresse ? (
              <View style={[styles.meta, { flex: 1 }]}>
                <MapPin size={13} color={colors.textMuted} />
                <Text style={styles.metaText} numberOfLines={1}>
                  {adresse}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onPress1}
          style={({ pressed }) => [styles.action, { backgroundColor: colors.whatsapp }, pressed && { opacity: 0.85 }]}
        >
          <MessageCircle size={16} color={colors.white} />
          <Text style={[styles.actionText, { color: colors.white }]}>WhatsApp</Text>
        </Pressable>
        <Pressable
          onPress={onPress2}
          style={({ pressed }) => [styles.action, styles.actionOutline, pressed && { opacity: 0.85 }]}
        >
          <Phone size={16} color={colors.primary} />
          <Text style={[styles.actionText, { color: colors.primary }]}>Appeler</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

export default UsersCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 14,
    marginBottom: 12,
    ...shadow,
  },
  row: { flexDirection: 'row', gap: 14 },
  avatar: { width: 72, height: 72, borderRadius: radius.md, backgroundColor: colors.primarySoft },
  avatarFallback: { alignItems: 'center', justifyContent: 'center' },
  initials: { fontFamily: fonts.bold, fontSize: 22, color: colors.primary },
  pro: {
    position: 'absolute',
    bottom: -6,
    alignSelf: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  proText: { fontFamily: fonts.bold, fontSize: 10, color: colors.white, letterSpacing: 0.5 },
  info: { flex: 1, justifyContent: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { fontFamily: fonts.bold, fontSize: 16, color: colors.text, flexShrink: 1 },
  job: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
    marginTop: 6,
  },
  jobText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontFamily: fonts.bold, fontSize: 13, color: colors.text },
  newText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.teal },
  metaText: { fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted, flexShrink: 1 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  action: {
    flex: 1,
    height: 42,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  actionOutline: { borderWidth: 1.5, borderColor: colors.border },
  actionText: { fontFamily: fonts.semibold, fontSize: 14 },
});
