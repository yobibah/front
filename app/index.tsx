import { Redirect } from 'expo-router';
import React from 'react';
import ChargementPage from '../src/component/chargement';
import useToken from '../src/hooks/GetToken';

// Point d'entrée : redirige vers l'app si un token existe, sinon vers l'accueil
export default function Index() {
  const { token, loading } = useToken();
  if (loading) return <ChargementPage />;
  return <Redirect href={token ? '/(tabs)' : '/welcome'} />;
}
