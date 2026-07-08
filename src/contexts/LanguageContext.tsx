import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { TranslationDictionary, Language } from '../types';
import enTranslations from '../../public/locales/en.json';
import zhTranslations from '../../public/locales/zh.json';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: enTranslations as TranslationDictionary,
  zh: zhTranslations as TranslationDictionary,
  fr: enTranslations as TranslationDictionary, // Fallback to EN for now
  ar: enTranslations as TranslationDictionary, // Fallback to EN for now
  ru: enTranslations as TranslationDictionary, // Fallback to EN for now
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check localStorage for saved language preference
    const saved = localStorage.getItem('language') as Language;
    if (saved && TRANSLATIONS[saved]) {
      return saved;
    }
    // Default to browser language if supported, otherwise English
    const browserLang = navigator.language.split('-')[0] as Language;
    return TRANSLATIONS[browserLang] ? browserLang : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = TRANSLATIONS[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
