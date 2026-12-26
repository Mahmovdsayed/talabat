import { translate, type TranslationKey } from "@/i18n/translate";
import type { Language } from "@/types/app";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { I18nManager } from "react-native";

interface LanguageContextValue {
  language: Language;
  isRTL: boolean;
  t: (key: TranslationKey) => string;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const initialLanguage: Language = I18nManager.isRTL ? "ar" : "en";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const isRTL = language === "ar";

  const setLanguage = useCallback((next: Language) => {
    const nextRTL = next === "ar";
    if (I18nManager.isRTL !== nextRTL) {
      I18nManager.allowRTL(nextRTL);
      I18nManager.forceRTL(nextRTL);
    }
    setLanguageState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "ar" ? "en" : "ar");
  }, [language, setLanguage]);

  const t = useCallback(
    (key: TranslationKey) => translate(language, key),
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      isRTL,
      t,
      setLanguage,
      toggleLanguage,
    }),
    [language, isRTL, t, setLanguage, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
