"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { en, type Dictionary } from "./en";
import { vi } from "./vi";
import { fr } from "./fr";

export type Locale = "EN" | "VI" | "FR";

const dictionaries: Record<Locale, Dictionary> = {
  EN: en,
  VI: vi,
  FR: fr,
};

const htmlLangMap: Record<Locale, string> = {
  EN: "en",
  VI: "vi",
  FR: "fr",
};

const STORAGE_KEY = "agentcollab-lang";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue>({
  locale: "EN",
  setLocale: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("EN");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && saved in dictionaries) {
      setLocaleState(saved);
      document.documentElement.lang = htmlLangMap[saved];
    } else {
      document.documentElement.lang = htmlLangMap.EN;
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = htmlLangMap[next];
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: dictionaries[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
