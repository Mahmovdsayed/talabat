import { createTheme, type Theme } from "@/theme/theme";
import type { ResolvedThemeMode, ThemePreference } from "@/types/app";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Appearance } from "react-native";
import { Uniwind, useUniwind } from "uniwind";

interface ThemeContextValue {
  preference: ThemePreference;
  mode: ResolvedThemeMode;
  isDark: boolean;
  theme: Theme;
  setThemeMode: (mode: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme: uniwindTheme } = useUniwind();
  const [preference, setPreference] = useState<ThemePreference>("system");

  const mode: ResolvedThemeMode = uniwindTheme === "dark" ? "dark" : "light";
  const isDark = mode === "dark";

  const setThemeMode = useCallback((next: ThemePreference) => {
    setPreference(next);
    Uniwind.setTheme(next);
    if (typeof Appearance.setColorScheme === "function") {
      Appearance.setColorScheme(next === "system" ? "unspecified" : next);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode(isDark ? "light" : "dark");
  }, [isDark, setThemeMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      mode,
      isDark,
      theme: createTheme(mode),
      setThemeMode,
      toggleTheme,
    }),
    [preference, mode, isDark, setThemeMode, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useAppTheme must be used within ThemeProvider");
  }
  return ctx;
}
