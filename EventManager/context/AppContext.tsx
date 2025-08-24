import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "../i18n/i18n";
import { I18nManager } from "react-native";
import RNRestart from "react-native-restart";
import { EventItem } from "../store/EventsSlice";

interface FavEvent extends EventItem {
  title?: string; 
}

export interface AppContextType {
  favorites: FavEvent[];
  toggleFavorite: (event: FavEvent) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<FavEvent[]>([]);
  const [language, setLanguage] = useState<string>('en');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('language');
        const lang = savedLanguage ?? 'en';
        setLanguage(lang);
        await i18n.changeLanguage(lang);
        I18nManager.forceRTL(lang === 'ar');

        const savedFavorites = await AsyncStorage.getItem('favorites');
        setFavorites(savedFavorites ? JSON.parse(savedFavorites) : []);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const toggleFavorite = async (event: FavEvent) => {
    const updatedFavorites = favorites.some(fav => fav.id === event.id)
      ? favorites.filter(fav => fav.id !== event.id)
      : [...favorites, event];
    setFavorites(updatedFavorites);
    await AsyncStorage.setItem('favorites', JSON.stringify(updatedFavorites));
  };

  const setAppLanguage = async (lang: string) => {
    if (lang === language) return;
    await AsyncStorage.setItem('language', lang);
    await i18n.changeLanguage(lang);
    I18nManager.forceRTL(lang === 'ar');
    setLanguage(lang);
    RNRestart.Restart();
  };

  const providerValue = {
    favorites,
    toggleFavorite,
    language,
    setLanguage: setAppLanguage,
  }


  return (
   <>
    {isLoading ? (
     null
  ) : (
      <AppContext.Provider value ={providerValue}>
        {children}
      </AppContext.Provider>
  )}
   </>
  );
};
