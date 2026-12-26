import { HeroUINativeProvider, type HeroUINativeConfig } from "heroui-native";
import { useMemo, type ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AuthProvider } from "./AuthProvider";
import { CartProvider } from "./CartProvider";
import { CountryProvider } from "./CountryProvider";
import { LanguageProvider, useLanguage } from "./LanguageProvider";
import { ThemeProvider } from "./ThemeProvider";

function HeroUIBridge({ children }: { children: ReactNode }) {
  const { isRTL } = useLanguage();

  const config = useMemo<HeroUINativeConfig>(
    () => ({
      isRTL,
      textProps: {
        allowFontScaling: true,
        maxFontSizeMultiplier: 1.5,
      },
      textInputProps: {
        allowFontScaling: true,
        maxFontSizeMultiplier: 1.5,
      },
    }),
    [isRTL],
  );

  return (
    <GestureHandlerRootView
      style={{ flex: 1, direction: isRTL ? "rtl" : "ltr" }}
    >
      <HeroUINativeProvider config={config}>{children}</HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CountryProvider>
          <AuthProvider>
            <CartProvider>
              <HeroUIBridge>{children}</HeroUIBridge>
            </CartProvider>
          </AuthProvider>
        </CountryProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
