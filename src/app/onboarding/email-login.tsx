import { NativeButton } from "@/components/native/NativeButton";
import { EyeIcon } from "@/components/onboarding/SocialIcons";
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

export default function EmailLoginScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { updateUser } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hidePassword, setHidePassword] = useState(true);

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  const isValid = email.trim().includes("@") && password.length >= 6;
  const iconColor = isDark ? "#F5F5F5" : "#222222";

  const handleLogin = () => {
    if (!isValid) {
      return;
    }
    updateUser({ email: email.trim() });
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
          <View className="flex-row mb-6">
            <Pressable
              onPress={() => router.back()}
              className="h-10 w-10 items-center justify-center active:opacity-70"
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
          </View>

          <View className="flex-row mb-5">
            <Text className="font-bold text-xl text-foreground">
              {t("onboarding.continueEmail")}
            </Text>
          </View>

          <View className="gap-3.5">
            <OnboardingTextInput
              containerClassName="h-14 justify-center rounded-xl border border-border bg-surface px-4"
              value={email}
              onChangeText={setEmail}
              placeholder={t("onboarding.emailPlaceholder")}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <OnboardingTextInput
              containerClassName="h-14 flex-row items-center rounded-xl border border-border bg-surface px-4"
              inputClassName="flex-1 text-base text-foreground"
              value={password}
              onChangeText={setPassword}
              placeholder={t("onboarding.passwordPlaceholder")}
              secureTextEntry={hidePassword}
              autoCapitalize="none"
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

          <View className="flex-row items-center justify-between mt-4">
            <Pressable className="active:opacity-70">
              <Text className="font-semibold text-sm text-foreground">
                {t("onboarding.forgotPassword")}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => router.push("/onboarding/email-signup")}
              className="active:opacity-70"
            >
              <Text className="font-semibold text-sm text-foreground">
                {t("onboarding.createAnAccount")}
              </Text>
            </Pressable>
          </View>
        </View>

        <NativeButton
          label={t("onboarding.loginButton")}
          disabled={!isValid}
          onPress={handleLogin}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
