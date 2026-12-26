import { NativeButton } from "@/components/native/NativeButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LocationPermissionScreen() {
  const insets = useSafeAreaInsets();
  const { isDark } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <View className="flex-1 w-full overflow-hidden">
        <Image
          source={require("../../../assets/images/location-hero.jpg")}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />
      </View>

      <View
        className="bg-background px-5 pt-6 gap-5"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        <View className="gap-2">
          <View className="flex-row">
            <Text className="font-bold text-2xl text-foreground">
              {t("onboarding.shareLocationTitle")}
            </Text>
          </View>
          <View className="flex-row">
            <Text
              className="flex-1 font-sans text-md text-text-secondary leading-5"
              style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
            >
              {t("onboarding.shareLocationSubtitle")}
            </Text>
          </View>
        </View>

        <NativeButton
          label={t("onboarding.continueButton")}
          onPress={() => router.push("/onboarding/delivery-address")}
        />
      </View>
    </View>
  );
}
