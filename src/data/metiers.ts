import {
  BrickWall,
  Car,
  Flame,
  Hammer,
  PaintBucket,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react-native';
import { STORAGE_URL } from '../hooks/useGetFetch';

export const METIERS = [
  { label: 'Plombier', Icon: Wrench, color: '#2563EB', bg: '#EAF1FE' },
  { label: 'Électricien', Icon: Zap, color: '#D97706', bg: '#FEF3E2' },
  { label: 'Soudeur', Icon: Flame, color: '#DC2626', bg: '#FDECEC' },
  { label: 'Décorateur', Icon: PaintBucket, color: '#9333EA', bg: '#F4ECFD' },
  { label: 'Maçon', Icon: BrickWall, color: '#B45309', bg: '#FBF0E4' },
  { label: 'Menuisier', Icon: Hammer, color: '#0F766E', bg: '#E4F5F3' },
  { label: 'Mécanicien', Icon: Car, color: '#334155', bg: '#EDF0F4' },
  { label: 'Ménage', Icon: Sparkles, color: '#DB2777', bg: '#FCE9F2' },
];

export type Worker = {
  id: string;
  name: string;
  profession: string;
  rating: number | null;
  location: string;
  imageUrl?: string;
  phone?: string;
  boosted?: boolean;
};

// Convertit un prestataire renvoyé par l'API Laravel en objet affichable
export function normalizeWorker(p: any): Worker {
  const profile = p.profile && p.profile !== 'lolo' ? String(p.profile) : '';
  return {
    id: String(p.id),
    name: [p.nom, p.prenom].filter(Boolean).join(' ') || 'Prestataire',
    profession: p.profession || '',
    rating: p.rating != null ? Number(p.rating) : null,
    location: p.adresse || '',
    imageUrl: profile ? (profile.startsWith('http') ? profile : STORAGE_URL + 'profiles/' + profile) : undefined,
    phone: p.numero || p.whatsapp || '',
    boosted: !!p.boosted || p.boosted === undefined,
  };
}

// Numéro au format international pour WhatsApp (Burkina Faso : +226)
export function toInternational(phone?: string) {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return '';
  return digits.length === 8 ? '226' + digits : digits;
}

// Données de démonstration, affichées si le serveur est injoignable
export const DEMO_WORKERS: Worker[] = [
  {
    id: 'd1',
    name: 'Thomas Dubois',
    profession: 'Plombier',
    rating: 4.9,
    location: 'Ouagadougou, Karpala',
    imageUrl: 'https://www.goafricaonline.com/media/cache/resolve/w400/uploads/media/category/0003/38/63fcded454dc5-plomberie-sanitaires.jpg',
    boosted: true,
    phone: '64981938',
  },
  {
    id: 'd2',
    name: 'Ilboudo Rasmane',
    profession: 'Décorateur',
    rating: 4.7,
    location: 'Ouagadougou, Pissy',
    imageUrl: 'https://lefaso.net/IMG/jpg/0f2e74e6-c5cb-40d2-a97b-edb8f6240b14.jpg',
    boosted: true,
    phone: '67890987',
  },
  {
    id: 'd3',
    name: 'Kaboré Ousmane',
    profession: 'Soudeur',
    rating: 4.3,
    location: 'Bobo-Dioulasso',
    imageUrl: 'https://c8.alamy.com/compfr/2f7r1t6/homme-dans-la-scene-de-rue-dans-le-village-du-malawi-avec-soudage-brut-definir-2f7r1t6.jpg',
    boosted: false,
    phone: '70112233',
  },
  {
    id: 'd4',
    name: 'Kinda Pascal',
    profession: 'Électricien',
    rating: 5,
    location: 'Ouagadougou, Tampouy',
    imageUrl: 'https://www.leforem.be/content/dam/leforemhe/fr/images/images-info-m%C3%A9tiers/Fotolia_81081267_M.jpg',
    boosted: true,
    phone: '67890987',
  },
];
