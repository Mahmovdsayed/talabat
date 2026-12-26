import { CountryRow } from "@/components/onboarding/CountryRow";
import { DeliveryHeroIllustration } from "@/components/onboarding/DeliveryHeroIllustration";
import { LanguageTogglePill } from "@/components/onboarding/LanguageTogglePill";
import { COUNTRIES } from "@/constants/countries";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import type { Country } from "@/types/country";
import { router } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CountryOnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { isDark } = useAppTheme();
  const { t } = useLanguage();
  const { selectCountry } = useCountry();

  const handleSelectCountry = (country: Country) => {
    selectCountry(country);
    router.push("/onboarding/auth");
  };

  return (
    <View className="flex-1 bg-background">
      <View
        style={{
          paddingTop: insets.top,
          backgroundColor: isDark ? "#1F1A18" : "#FAF6F3",
        }}
        className="overflow-hidden"
      >
        <DeliveryHeroIllustration />
        <View
          style={{ top: insets.top + 8 }}
          className="absolute right-4 z-10"
        >
          <LanguageTogglePill />
        </View>
      </View>

      <View className="flex-1 bg-background px-5 pt-6">
        <View className="flex-row mb-2">
          <Text className="font-bold text-xl text-foreground">
            {t("onboarding.deliveringTo")}
          </Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        >
          {COUNTRIES.map((country, index) => (
            <CountryRow
              key={country.code}
              country={country}
              label={t(`countries.${country.code}`)}
              onPress={handleSelectCountry}
              showDivider={index < COUNTRIES.length - 1}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
