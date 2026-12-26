import { AuthProviderButton } from "@/components/onboarding/AuthProviderButton";
import { CountryFlag } from "@/components/onboarding/CountryFlag";
import { LanguageTogglePill } from "@/components/onboarding/LanguageTogglePill";
import {
  AppleIcon,
  EmailOutlineIcon,
  FacebookIcon,
  GoogleIcon,
  PhoneOutlineIcon,
} from "@/components/onboarding/SocialIcons";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

const MAROON = "#3D0A14";

export default function AuthOnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const { isDark, theme } = useAppTheme();
  const { t } = useLanguage();
  const { selectedCountry } = useCountry();
  const { signInAsGuest } = useAuth();

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  const heroHeight = Math.round(screenHeight * 0.46);
  const iconColor = isDark ? "#F5F5F5" : "#222222";

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      <View style={{ height: heroHeight }} className="relative w-full">
        <Image
          source={require("../../../assets/images/welcome-hero.jpg")}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />

        <View
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.22)" }}
        />

        <View
          style={{ paddingTop: insets.top + 8, direction: "ltr" }}
          className="absolute top-0 left-0 right-0 flex-row items-center justify-between px-5 z-10"
        >
          <Pressable
            onPress={() => router.replace("/onboarding/country")}
            className="flex-row items-center gap-1.5 active:opacity-80"
          >
            <CountryFlag code={selectedCountry.code} size={28} />
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
              <Path
                d="M6 9l6 6 6-6"
                stroke="#FFFFFF"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </Pressable>

          <View className="flex-row items-center gap-3">
            <LanguageTogglePill />
            <Pressable
              onPress={() => {
                signInAsGuest();
              }}
              className="active:opacity-80"
            >
              <Text className="font-medium text-base text-white underline">
                {t("onboarding.skip")}
              </Text>
            </Pressable>
          </View>
        </View>

        <View className="absolute bottom-7 left-0 right-0 items-center z-10">
          <Text
            className="font-bold text-white text-center"
            style={{ fontSize: 34, lineHeight: 40 }}
          >
            {t("onboarding.welcomeTo")}
          </Text>
        </View>

        <View className="absolute -bottom-1 left-0 right-0">
          <Svg
            width="100%"
            height={36}
            viewBox="0 0 390 36"
            preserveAspectRatio="none"
          >
            <Path
              d="M0,0 Q195,30 390,0 L390,10 Q195,40 0,10 Z"
              fill={MAROON}
            />
            <Path
              d="M0,10 Q195,40 390,10 L390,36 L0,36 Z"
              fill={theme.colors.background}
            />
          </Svg>
        </View>

        <View className="absolute -bottom-5 left-0 right-0 items-center z-20">
          <View
            style={{ transform: [{ rotate: "-4deg" }] }}
            className="bg-primary px-5 py-1.5"
          >
            <Text
              className="font-extrabold text-white tracking-tight"
              style={{ fontSize: 28, lineHeight: 32 }}
            >
              talabat
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1 bg-background"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 34,
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 24,
        }}
      >
        <Text className="font-sans font-bold text-md text-foreground text-center mb-6">
          {t("onboarding.welcomeSubtitle")}
        </Text>

        <View className="gap-3.5">
          <AuthProviderButton
            icon={<PhoneOutlineIcon color={iconColor} />}
            label={t("onboarding.continuePhone")}
            onPress={() => router.push("/onboarding/phone")}
          />
          <AuthProviderButton
            icon={<EmailOutlineIcon color={iconColor} />}
            label={t("onboarding.continueEmail")}
            onPress={() => router.push("/onboarding/email-login")}
          />
          <AuthProviderButton
            icon={<GoogleIcon />}
            label={t("onboarding.continueGoogle")}
          />
          <AuthProviderButton
            icon={<AppleIcon color={iconColor} />}
            label={t("onboarding.continueApple")}
          />
          <AuthProviderButton
            icon={<FacebookIcon />}
            label={t("onboarding.continueFacebook")}
          />
        </View>
      </ScrollView>
    </View>
  );
}
