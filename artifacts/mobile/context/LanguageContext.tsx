import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  Language,
  Translations,
  getTranslations,
} from "@/constants/translations";

const LANGUAGE_KEY = "ai_doctor_language";

interface LanguageContextValue {
  language: Language;
  t: Translations;
  setLanguage: (lang: Language) => Promise<void>;
  isReady: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "English",
  t: getTranslations("English"),
  setLanguage: async () => {},
  isReady: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("English");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(LANGUAGE_KEY).then((saved) => {
      if (saved) {
        setLanguageState(saved as Language);
      }
      setIsReady(true);
    });
  }, []);

  const setLanguage = useCallback(async (lang: Language) => {
    setLanguageState(lang);
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        t: getTranslations(language),
        setLanguage,
        isReady,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export async function hasLanguageSet(): Promise<boolean> {
  const val = await AsyncStorage.getItem(LANGUAGE_KEY);
  return val !== null;
}
