'use client';

import React, { createContext, useContext, useSyncExternalStore } from 'react';
import { translations, Language } from '@/lib/translations';

type TranslationDictionary = (typeof translations)[Language];

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
};

const LANGUAGE_CHANGE_EVENT = 'abn-language-change';

function subscribeLanguage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  const savedLang = localStorage.getItem('language');
  return savedLang === 'pt' || savedLang === 'en' || savedLang === 'fr' ? savedLang : 'pt';
}

function getServerLanguageSnapshot(): Language {
  return 'pt';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot,
  );

  const setLanguage = (lang: Language) => {
    localStorage.setItem('language', lang);
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
