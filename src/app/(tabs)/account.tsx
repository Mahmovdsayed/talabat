import { CountryFlag } from "@/components/onboarding/CountryFlag";
import { AccountSkeleton } from "@/components/skeletons/AccountSkeleton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Rect } from "react-native-svg";

const ORANGE = "#FF5A00";
const MAROON = "#3D0A14";

function GuestPhoneBadge() {
  return (
    <View style={{ transform: [{ rotate: "16deg" }] }}>
      <Svg width={66} height={88} viewBox="0 0 66 88">
        <Rect
          x={4}
          y={20}
          width={6}
          height={14}
          rx={2}
          fill={ORANGE}
          transform="rotate(-55 7 27)"
        />
        <Rect
          x={14}
          y={4}
          width={6}
          height={14}
          rx={2}
          fill={ORANGE}
          transform="rotate(-22 17 11)"
        />
        <Rect x={14} y={20} width={46} height={64} rx={10} fill={MAROON} />
        <Rect x={19} y={26} width={36} height={52} rx={6} fill={ORANGE} />
        <Rect x={30} y={29} width={14} height={3} rx={1.5} fill={MAROON} />
        <Path
          d="M36 42v17c0 3 2 5 5 5h3v-5h-2.5c-.8 0-1-.4-1-1.2V50h3.5v-4.5h-3.5V42H36z"
          fill="#FFFFFF"
        />
      </Svg>
    </View>
  );
}

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const { isDark } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { user, signOut } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 550);
    return () => clearTimeout(timer);
  }, []);

  const iconColor = isDark ? "#F5F5F5" : "#222222";
  const displayName =
    !user.isGuest && user.firstName
      ? `${t("account.hiUser")} ${user.firstName}`
      : t("account.hiGuest");

  const handleLogin = () => {
    signOut();
  };

  if (isLoading) {
    return (
      <View
        className="flex-1 bg-background"
        style={{ paddingTop: insets.top + 8 }}
      >
        <AccountSkeleton />
      </View>
    );
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + 12,
        paddingBottom: insets.bottom + 96,
      }}
    >
      <View className="flex-row items-center justify-between px-5 pb-5 border-b border-divider">
        <View className="flex-row items-center gap-3.5">
          <View className="h-12 w-12 items-center justify-center rounded-full border border-foreground bg-surface">
            <Svg width={24} height={24} viewBox="0 0 24 24" fill={iconColor}>
              <Circle cx={12} cy={8} r={4} />
              <Path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </Svg>
          </View>

          <View className="gap-0.5">
            <View className="flex-row">
              <Text className="font-bold text-lg text-foreground">
                {displayName}
              </Text>
            </View>
            {selectedCountry && (
              <View className="flex-row items-center gap-1.5">
                <CountryFlag code={selectedCountry.code} size={16} />
                <Text className="font-sans text-sm text-text-secondary">
                  {user.location?.label ||
                    t(`countries.${selectedCountry.code}`)}
                </Text>
              </View>
            )}
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/settings")}
          className="h-10 w-10 items-center justify-center rounded-full active:bg-surface-secondary"
        >
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
            <Circle cx={12} cy={12} r={3} stroke={iconColor} strokeWidth={1.8} />
            <Path
              d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              stroke={iconColor}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      </View>

      <View className="px-5 pt-5 gap-6">
        {user.isGuest && (
          <View className="rounded-2xl border border-border bg-surface p-5 flex-row items-center justify-between gap-3">
            <View className="flex-1 gap-2">
              <View className="flex-row">
                <Text className="font-bold text-lg text-foreground">
                  {t("account.heyThere")}
                </Text>
              </View>
              <Text
                className="font-sans text-sm text-text-secondary leading-5"
                style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
              >
                {t("account.guestSubtitle")}
              </Text>
              <View className="flex-row pt-1.5">
                <Pressable
                  onPress={handleLogin}
                  className="rounded-full bg-primary px-6 py-2.5 active:opacity-90"
                >
                  <Text className="font-semibold text-sm text-white">
                    {t("account.logIn")}
                  </Text>
                </Pressable>
              </View>
            </View>
            <GuestPhoneBadge />
          </View>
        )}

        <View className="gap-1">
          <Pressable
            onPress={() => router.push("/(tabs)/orders")}
            className="flex-row items-center gap-4 py-4 active:bg-surface-secondary"
          >
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
              <Path
                d="M6 3h12a1 1 0 0 1 1 1v17l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1z"
                stroke={iconColor}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <Path
                d="M9 8h6M9 12h6"
                stroke={iconColor}
                strokeWidth={1.8}
                strokeLinecap="round"
              />
            </Svg>
            <Text className="font-medium text-base text-foreground">
              {t("account.yourOrders")}
            </Text>
          </Pressable>

          <Pressable className="flex-row items-center gap-4 py-4 active:bg-surface-secondary">
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
              <Circle cx={12} cy={12} r={9} stroke={iconColor} strokeWidth={1.8} />
              <Path
                d="M9.5 9.5a2.5 2.5 0 1 1 4.2 1.8c-.7.6-1.2 1-1.2 2"
                stroke={iconColor}
                strokeWidth={1.8}
                strokeLinecap="round"
              />
              <Circle cx={12.5} cy={16.5} r={1} fill={iconColor} />
            </Svg>
            <Text className="font-medium text-base text-foreground">
              {t("account.getHelp")}
            </Text>
          </Pressable>

          <Pressable className="flex-row items-center gap-4 py-4 active:bg-surface-secondary">
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
              <Circle cx={12} cy={12} r={9} stroke={iconColor} strokeWidth={1.8} />
              <Path
                d="M12 11v5M12 8h.01"
                stroke={iconColor}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
            <Text className="font-medium text-base text-foreground">
              {t("account.aboutApp")}
            </Text>
          </Pressable>

          <Pressable className="flex-row items-center gap-4 py-4 active:bg-surface-secondary">
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
              <Circle cx={12} cy={12} r={9} stroke={iconColor} strokeWidth={1.8} />
              <Path
                d="M12 11v5M12 8h.01"
                stroke={iconColor}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
            <Text className="font-medium text-base text-foreground">
              {t("account.registerPartner")}
            </Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
