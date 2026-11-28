// Configuration centrale de l'API : modifier uniquement ici l'adresse du backend
const BASE_URL = 'http://192.168.11.244:8000/api/';

export const API_URL = BASE_URL;
export const STORAGE_URL = BASE_URL.replace(/api\/$/, 'storage/');

export default function uri() {
  return BASE_URL;
}
