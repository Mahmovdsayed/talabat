import "../global.css";

import { SplashScreenView } from "@/components/splash/SplashScreenView";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as NavigationThemeProvider,
  Stack,
} from "expo-router";
import { AppProviders } from "@/providers/AppProviders";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";

SplashScreen.preventAutoHideAsync();

const SPLASH_DURATION_MS = 1600;

function RootNavigator() {
  const { isDark, theme } = useAppTheme();
  const { isAuthenticated, isHydrated: authHydrated } = useAuth();
  const { isHydrated: countryHydrated } = useCountry();

  if (!authHydrated || !countryHydrated) {
    return null;
  }

  return (
    <NavigationThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        key={isAuthenticated ? "app" : "onboarding"}
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontFamily: theme.fonts.bold },
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Protected guard={!isAuthenticated} redirectTo="/(tabs)/home">
          <Stack.Screen name="onboarding" />
        </Stack.Protected>
        <Stack.Protected
          guard={isAuthenticated}
          redirectTo="/onboarding/country"
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="cart" />
          <Stack.Screen name="checkout" />
          <Stack.Screen name="store/[id]" />
          <Stack.Screen name="store/search" />
          <Stack.Screen
            name="store/product/[id]"
            options={{ presentation: "modal" }}
          />
        </Stack.Protected>
      </Stack>
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);
  const [fontsLoaded, fontError] = useFonts({
    "TTCommonsPro-Regular": require("../../assets/font/Fontspring-DEMO-tt_commons_pro_regular.otf"),
    "TTCommonsPro-Medium": require("../../assets/font/Fontspring-DEMO-tt_commons_pro_medium.otf"),
    "TTCommonsPro-DemiBold": require("../../assets/font/Fontspring-DEMO-tt_commons_pro_demibold.otf"),
    "TTCommonsPro-Bold": require("../../assets/font/Fontspring-DEMO-tt_commons_pro_bold.otf"),
    "TTCommonsPro-ExtraBold": require("../../assets/font/Fontspring-DEMO-tt_commons_pro_extrabold.otf"),
  });

  useEffect(() => {
    if (!fontsLoaded && !fontError) {
      return;
    }

    SplashScreen.hideAsync();
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <AppProviders>
      {showSplash ? (
        <>
          <StatusBar style="light" />
          <SplashScreenView />
        </>
      ) : (
        <RootNavigator />
      )}
    </AppProviders>
  );
}
