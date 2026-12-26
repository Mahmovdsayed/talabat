import { NativeButton } from "@/components/native/NativeButton";
import { OnboardingTextInput } from "@/components/onboarding/OnboardingTextInput";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

export default function CreateAccountScreen() {
  const insets = useSafeAreaInsets();
  const { isDark } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { updateUser } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(true);

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  const canSubmit =
    firstName.trim().length > 0 && lastName.trim().length > 0 && acceptedTerms;
  const iconColor = isDark ? "#F5F5F5" : "#222222";

  const handleCreateAccount = () => {
    if (!canSubmit) {
      return;
    }
    updateUser({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      marketingOptIn,
    });
    router.push("/onboarding/location-permission");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        className="flex-1 px-5 justify-between"
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: insets.bottom + 16,
        }}
      >
        <View>
          <View className="flex-row items-center gap-3 mb-6">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface active:bg-surface-secondary"
            >
              <Svg
                width={18}
                height={18}
                viewBox="0 0 24 24"
                fill="none"
                style={{ transform: [{ scaleX: isRTL ? -1 : 1 }] }}
              >
                <Path
                  d="M19 12H5M12 19l-7-7 7-7"
                  stroke={iconColor}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>

            <Text className="font-semibold text-lg text-foreground">
              {t("onboarding.createAccountTitle")}
            </Text>
          </View>

          <View className="gap-3.5">
            <OnboardingTextInput
              containerClassName="h-14 justify-center rounded-xl border border-border bg-surface px-4"
              value={firstName}
              onChangeText={setFirstName}
              placeholder={t("onboarding.firstName")}
            />

            <OnboardingTextInput
              containerClassName="h-14 justify-center rounded-xl border border-border bg-surface px-4"
              value={lastName}
              onChangeText={setLastName}
              placeholder={t("onboarding.lastName")}
            />
          </View>
        </View>

        <View className="gap-5">
          <View className="gap-4">
            <Pressable
              onPress={() => setAcceptedTerms((prev) => !prev)}
              className="flex-row items-start gap-3"
            >
              <View
                className={`mt-0.5 h-5 w-5 items-center justify-center rounded border ${
                  acceptedTerms
                    ? "border-foreground bg-foreground"
                    : "border-border-strong bg-surface"
                }`}
              >
                {acceptedTerms && (
                  <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M20 6L9 17l-5-5"
                      stroke={isDark ? "#171717" : "#FFFFFF"}
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                )}
              </View>
              <Text
                className="flex-1 font-sans text-sm text-text-secondary leading-5"
                style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
              >
                {t("onboarding.agreeTermsPrefix")}
                <Text className="underline text-foreground">
                  {t("onboarding.privacyPolicy")}
                </Text>
                {t("onboarding.and")}
                <Text className="underline text-foreground">
                  {t("onboarding.termsOfUse")}
                </Text>
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setMarketingOptIn((prev) => !prev)}
              className="flex-row items-center gap-3"
            >
              <View
                className={`h-5 w-5 items-center justify-center rounded border ${
                  marketingOptIn
                    ? "border-foreground bg-foreground"
                    : "border-border-strong bg-surface"
                }`}
              >
                {marketingOptIn && (
                  <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M20 6L9 17l-5-5"
                      stroke={isDark ? "#171717" : "#FFFFFF"}
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                )}
              </View>
              <Text
                className="flex-1 font-sans text-sm text-text-secondary"
                style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
              >
                {t("onboarding.marketingOptIn")}
              </Text>
            </Pressable>
          </View>

          <NativeButton
            label={t("onboarding.createAccountButton")}
            disabled={!canSubmit}
            onPress={handleCreateAccount}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
