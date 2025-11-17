import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Place = {
  id: string;
  title: string;
  coords: string;
  snippet?: string;
  description?: string;
  img?: any;        
  heroImage?: any;  
};

type Ctx = {
  favorites: Place[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (place: Place) => void;
};

const KEY = '@fav_places_v1';
const C = createContext<Ctx | null>(null);

export const FavoritesProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [favorites, setFavorites] = useState<Place[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setFavorites(JSON.parse(raw));
      } catch {}
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(KEY, JSON.stringify(favorites)).catch(() => {});
  }, [favorites]);

  const isFavorite = (id: string) => favorites.some(p => p.id === id);

  const toggleFavorite = (place: Place) => {
    setFavorites(prev =>
      prev.some(p => p.id === place.id)
        ? prev.filter(p => p.id !== place.id)
        : [...prev, place]
    );
  };

  const value = useMemo(() => ({ favorites, isFavorite, toggleFavorite }), [favorites]);
  return <C.Provider value={value}>{children}</C.Provider>;
};

export const useFavorites = () => {
  const ctx = useContext(C);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
};
