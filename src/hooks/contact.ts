import { Linking } from 'react-native';
import Toast from 'react-native-toast-message';
import { toInternational } from '../data/metiers';

const MESSAGE = encodeURIComponent('Bonjour, je vous ai trouvé sur Joba et je suis intéressé par vos services.');

export async function openWhatsApp(phone?: string) {
  const num = toInternational(phone);
  if (!num) return Toast.show({ type: 'error', text1: 'Numéro indisponible' });
  try {
    await Linking.openURL(`https://wa.me/${num}?text=${MESSAGE}`);
  } catch {
    Toast.show({ type: 'error', text1: 'Impossible d’ouvrir WhatsApp' });
  }
}

export async function callPhone(phone?: string) {
  const num = (phone || '').replace(/\s/g, '');
  if (!num) return Toast.show({ type: 'error', text1: 'Numéro indisponible' });
  try {
    await Linking.openURL(`tel:${num}`);
  } catch {
    Toast.show({ type: 'error', text1: 'Impossible de lancer l’appel' });
  }
}
