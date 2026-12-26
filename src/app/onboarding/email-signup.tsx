import { NativeButton } from "@/components/native/NativeButton";
import { OnboardingTextInput } from "@/components/onboarding/OnboardingTextInput";
import { EyeIcon } from "@/components/onboarding/SocialIcons";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Spinner } from "heroui-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

export default function EmailSignupScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { updateUser } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);
  const [marketingOptIn, setMarketingOptIn] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  const hasLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const isPasswordValid =
    hasLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;
  const canSubmit =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    email.trim().includes("@") &&
    isPasswordValid;

  const iconColor = isDark ? "#F5F5F5" : "#222222";

  const handleSubmit = () => {
    if (!canSubmit || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    updateUser({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      marketingOptIn,
    });
    setTimeout(() => {
      setIsSubmitting(false);
      router.push("/onboarding/location-permission");
    }, 800);
  };

  const rules = [
    { label: t("onboarding.ruleUppercase"), met: hasUppercase },
    { label: t("onboarding.ruleLowercase"), met: hasLowercase },
    { label: t("onboarding.ruleNumber"), met: hasNumber },
    { label: t("onboarding.ruleSpecial"), met: hasSpecial },
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background"
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        className="flex-row items-center gap-3 px-5 pb-3"
        style={{ paddingTop: insets.top + 12 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-9 w-9 items-center justify-center active:opacity-70"
        >
          <Svg
            width={22}
            height={22}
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

        <Text className="font-semibold text-base text-foreground">
          {t("onboarding.welcomeToTalabat")}
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View className="flex-row mt-2 mb-5">
          <Text className="font-bold text-xl text-foreground">
            {t("onboarding.continueEmail")}
          </Text>
        </View>

        <View className={`gap-3 ${isSubmitting ? "opacity-50" : ""}`}>
          <OnboardingTextInput
            containerClassName="h-13 justify-center rounded-lg border border-border bg-surface px-4"
            value={firstName}
            onChangeText={setFirstName}
            placeholder={t("onboarding.firstName")}
            editable={!isSubmitting}
          />

          <OnboardingTextInput
            containerClassName="h-13 justify-center rounded-lg border border-border bg-surface px-4"
            value={lastName}
            onChangeText={setLastName}
            placeholder={t("onboarding.lastName")}
            editable={!isSubmitting}
          />

          <OnboardingTextInput
            containerClassName="h-13 justify-center rounded-lg border border-border bg-surface px-4"
            value={email}
            onChangeText={setEmail}
            placeholder={t("onboarding.emailPlaceholder")}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isSubmitting}
          />

          <OnboardingTextInput
            containerClassName="h-13 flex-row items-center rounded-lg border border-border bg-surface px-4"
            inputClassName="flex-1 text-base text-foreground"
            value={password}
            onChangeText={setPassword}
            placeholder={t("onboarding.choosePasswordPlaceholder")}
            secureTextEntry={hidePassword}
            autoCapitalize="none"
            editable={!isSubmitting}
            trailing={
              <Pressable
                onPress={() => setHidePassword((prev) => !prev)}
                className="ps-2 active:opacity-70"
              >
                <EyeIcon
                  color={theme.colors.textSecondary}
                  hidden={hidePassword}
                />
              </Pressable>
            }
          />
        </View>

        <View className={`mt-3 gap-1.5 ${isSubmitting ? "opacity-50" : ""}`}>
          <View className="flex-row mb-1">
            <Text
              className={`font-sans text-xs ${
                hasLength ? "text-success" : "text-text-secondary"
              }`}
            >
              {t("onboarding.passwordRulesTitle")}
            </Text>
          </View>

          {rules.map((rule) => (
            <View
              key={rule.label}
              className="flex-row items-center gap-2 ps-1"
            >
              <View
                className={`h-1 w-1 rounded-full ${
                  rule.met ? "bg-success" : "bg-text-secondary"
                }`}
              />
              <Text
                className={`font-sans text-xs ${
                  rule.met ? "text-success" : "text-text-secondary"
                }`}
              >
                {rule.label}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View
        className="border-t border-divider bg-background px-5 pt-4 gap-4"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        <Pressable
          disabled={isSubmitting}
          onPress={() => setMarketingOptIn((prev) => !prev)}
          className="flex-row items-center gap-3"
        >
          <View
            className={`h-5 w-5 items-center justify-center rounded border ${
              marketingOptIn
                ? isSubmitting
                  ? "border-border bg-default"
                  : "border-foreground bg-foreground"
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

        {isSubmitting ? (
          <View className="h-13 items-center justify-center rounded-full bg-primary">
            <Spinner size="sm" color="#FFFFFF" />
          </View>
        ) : (
          <NativeButton
            label={t("onboarding.createAccountButton")}
            disabled={!canSubmit}
            onPress={handleSubmit}
          />
        )}

        <Text className="font-sans text-xs text-text-secondary text-center leading-4">
          {t("onboarding.byCreatingAccountPrefix")}
          <Text className="underline text-foreground">
            {t("onboarding.privacyPolicy")}
          </Text>
          {t("onboarding.andToThe")}
          <Text className="underline text-foreground">
            {t("onboarding.termsOfUse")}
          </Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}
