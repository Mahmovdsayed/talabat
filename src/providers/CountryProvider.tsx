import { COUNTRIES } from "@/constants/countries";
import type { Country } from "@/types/country";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const COUNTRY_STORAGE_KEY = "@talabat/country";

interface CountryContextValue {
  selectedCountry: Country | null;
  isHydrated: boolean;
  selectCountry: (country: Country) => void;
}

const CountryContext = createContext<CountryContextValue | null>(null);

export function CountryProvider({ children }: { children: ReactNode }) {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(COUNTRY_STORAGE_KEY)
      .then((code) => {
        if (!active || !code) {
          return;
        }
        const found = COUNTRIES.find((item) => item.code === code) ?? null;
        setSelectedCountry(found);
      })
      .catch(() => {})
      .finally(() => {
        if (active) {
          setIsHydrated(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const selectCountry = useCallback((country: Country) => {
    setSelectedCountry(country);
    AsyncStorage.setItem(COUNTRY_STORAGE_KEY, country.code).catch(() => {});
  }, []);

  const value = useMemo<CountryContextValue>(
    () => ({
      selectedCountry,
      isHydrated,
      selectCountry,
    }),
    [selectedCountry, isHydrated, selectCountry],
  );

  return (
    <CountryContext.Provider value={value}>{children}</CountryContext.Provider>
  );
}

export function useCountry(): CountryContextValue {
  const ctx = useContext(CountryContext);
  if (!ctx) {
    throw new Error("useCountry must be used within CountryProvider");
  }
  return ctx;
}
