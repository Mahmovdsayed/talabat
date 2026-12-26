import { NativeBottomSheet } from "@/components/native/NativeBottomSheet";
import { NativeButton } from "@/components/native/NativeButton";
import { CountryFlag } from "@/components/onboarding/CountryFlag";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { InputOTP, Spinner } from "heroui-native";
import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Rect } from "react-native-svg";

type DeliveryMethod = "sms" | "call";

export default function PhoneOnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { updateUser } = useAuth();

  const [phone, setPhone] = useState("");
  const [showMethodSheet, setShowMethodSheet] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<DeliveryMethod | null>(
    null,
  );
  const [showOtpSheet, setShowOtpSheet] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [countdown, setCountdown] = useState(25);

  useEffect(() => {
    if (!showOtpSheet || countdown <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [showOtpSheet, countdown]);

  if (!selectedCountry) {
    return <Redirect href="/onboarding/country" />;
  }

  const isValid = phone.trim().length >= 6;
  const iconColor = isDark ? "#F5F5F5" : "#222222";
  const formattedPhone = `${selectedCountry.dialCode.replace("+", "")} ${phone.trim()}`;

  const handleGetCode = () => {
    if (!selectedMethod) {
      return;
    }
    setShowMethodSheet(false);
    setOtp("");
    setCountdown(25);
    setIsVerifying(false);
    setShowOtpSheet(true);
  };

  const handleOtpComplete = (code: string) => {
    if (code.length < 6 || isVerifying) {
      return;
    }
    setIsVerifying(true);
    updateUser({ phone: formattedPhone });
    setTimeout(() => {
      setIsVerifying(false);
      setShowOtpSheet(false);
      router.push("/onboarding/create-account");
    }, 700);
  };

  const formatTimer = (seconds: number) => {
    const secs = seconds.toString().padStart(2, "0");
    return `0:${secs}`;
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
              className="h-11 w-11 items-center justify-center rounded-full border border-border bg-surface active:bg-surface-secondary"
            >
              <Svg
                width={20}
                height={20}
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

          <View className="flex-row mb-1.5">
            <Text className="font-bold text-xl text-foreground">
              {t("onboarding.phoneTitle")}
            </Text>
          </View>

          <View className="flex-row mb-6">
            <Text className="font-sans text-md text-text-secondary">
              {t("onboarding.phoneSubtitle")}
            </Text>
          </View>

          <View className="h-14 flex-row items-center rounded-xl border border-border bg-surface px-3.5">
            <Pressable
              onPress={() => router.push("/onboarding/country")}
              className="flex-row items-center gap-1.5 active:opacity-80"
            >
              <CountryFlag code={selectedCountry.code} size={24} />
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M6 9l6 6 6-6"
                  stroke={theme.colors.textSecondary}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </Pressable>

            <View className="mx-3 h-6 w-px bg-divider" />

            <TextInput
              value={phone}
              onChangeText={setPhone}
              placeholder={t("onboarding.phonePlaceholder")}
              placeholderTextColor={theme.colors.textTertiary}
              keyboardType="phone-pad"
              autoFocus
              className="flex-1 text-base text-foreground"
              style={{
                fontFamily: theme.fonts.regular,
                writingDirection: isRTL ? "rtl" : "ltr",
              }}
            />
          </View>
        </View>

        <NativeButton
          label={t("onboarding.continueButton")}
          disabled={!isValid}
          onPress={() => setShowMethodSheet(true)}
        />
      </View>

      <NativeBottomSheet
        isPresented={showMethodSheet}
        onClose={() => setShowMethodSheet(false)}
      >
        <View
          className="bg-surface px-5 pt-5"
          style={{ paddingBottom: insets.bottom + 20 }}
        >
          <View className="flex-row mb-4">
            <Pressable
              onPress={() => setShowMethodSheet(false)}
              className="h-9 w-9 items-center justify-center rounded-full border border-border bg-surface active:bg-surface-secondary"
            >
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M18 6L6 18M6 6l12 12"
                  stroke={iconColor}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
            </Pressable>
          </View>

          <View className="flex-row mb-1">
            <Text className="font-bold text-xl text-foreground">
              {t("onboarding.chooseCodeTitle")}
            </Text>
          </View>
          <View className="flex-row mb-1">
            <Text className="font-sans text-md text-text-secondary">
              {t("onboarding.chooseCodeSubtitle")}
            </Text>
          </View>
          <View className="flex-row mb-5">
            <Text className="font-medium text-md text-foreground">
              {formattedPhone}
            </Text>
          </View>

          <View className="mb-6">
            <Pressable
              onPress={() => setSelectedMethod("sms")}
              className="flex-row items-center justify-between py-4 border-b border-divider"
            >
              <View className="flex-row items-center gap-3">
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                    stroke={iconColor}
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text className="font-medium text-base text-foreground">
                  {t("onboarding.sendSms")}
                </Text>
              </View>
              <View
                className={`h-5 w-5 rounded-full items-center justify-center border-2 ${
                  selectedMethod === "sms"
                    ? "border-foreground bg-foreground"
                    : "border-border-strong"
                }`}
              >
                {selectedMethod === "sms" && (
                  <View className="h-2 w-2 rounded-full bg-surface" />
                )}
              </View>
            </Pressable>

            <Pressable
              onPress={() => setSelectedMethod("call")}
              className="flex-row items-center justify-between py-4"
            >
              <View className="flex-row items-center gap-3">
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Rect
                    x={6}
                    y={2}
                    width={12}
                    height={20}
                    rx={2}
                    stroke={iconColor}
                    strokeWidth={1.8}
                  />
                  <Path
                    d="M12 18h.01"
                    stroke={iconColor}
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                </Svg>
                <Text className="font-medium text-base text-foreground">
                  {t("onboarding.callMe")}
                </Text>
              </View>
              <View
                className={`h-5 w-5 rounded-full items-center justify-center border-2 ${
                  selectedMethod === "call"
                    ? "border-foreground bg-foreground"
                    : "border-border-strong"
                }`}
              >
                {selectedMethod === "call" && (
                  <View className="h-2 w-2 rounded-full bg-surface" />
                )}
              </View>
            </Pressable>
          </View>

          <NativeButton
            label={t("onboarding.getCode")}
            disabled={!selectedMethod}
            onPress={handleGetCode}
          />
        </View>
      </NativeBottomSheet>

      <NativeBottomSheet
        isPresented={showOtpSheet}
        onClose={() => setShowOtpSheet(false)}
      >
        <View
          className="bg-surface px-5 pt-5"
          style={{ paddingBottom: insets.bottom + 24 }}
        >
          <View className="flex-row mb-4">
            <Pressable
              onPress={() => setShowOtpSheet(false)}
              className="h-9 w-9 items-center justify-center rounded-full border border-border bg-surface active:bg-surface-secondary"
            >
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M18 6L6 18M6 6l12 12"
                  stroke={iconColor}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
            </Pressable>
          </View>

          <View className="flex-row mb-1">
            <Text className="font-bold text-xl text-foreground">
              {t("onboarding.enterCodeTitle")}
            </Text>
          </View>
          <View className="flex-row mb-5">
            <Text className="font-sans text-md text-text-secondary">
              {t("onboarding.codeSentTo")} {formattedPhone}
            </Text>
          </View>

          <View className="flex-row items-center justify-center gap-3 mb-4">
            <InputOTP
              maxLength={6}
              placeholder="      "
              value={otp}
              onChange={setOtp}
              onComplete={handleOtpComplete}
            >
              <InputOTP.Group>
                {({ slots }) => (
                  <>
                    {slots.map((slot) => (
                      <InputOTP.Slot key={slot.index} index={slot.index} />
                    ))}
                  </>
                )}
              </InputOTP.Group>
            </InputOTP>
            {isVerifying && <Spinner size="sm" color={theme.colors.primary} />}
          </View>

          <View className="flex-row items-center gap-1.5">
            <Text className="font-sans text-sm text-text-secondary">
              {t("onboarding.didntReceiveCode")}
            </Text>
            <Pressable
              disabled={countdown > 0}
              onPress={() => setCountdown(25)}
            >
              <Text
                className={`font-medium text-sm underline ${
                  countdown > 0 ? "text-text-tertiary" : "text-foreground"
                }`}
              >
                {countdown > 0
                  ? `${t("onboarding.resend")} ${formatTimer(countdown)}`
                  : t("onboarding.resend")}
              </Text>
            </Pressable>
          </View>
        </View>
      </NativeBottomSheet>
    </KeyboardAvoidingView>
  );
}
