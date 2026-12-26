import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

interface SettingsRowProps {
  label: string;
  value?: string;
  onPress?: () => void;
  showDivider?: boolean;
  isRTL: boolean;
  chevronColor: string;
}

function SettingsRow({
  label,
  value,
  onPress,
  showDivider = false,
  isRTL,
  chevronColor,
}: SettingsRowProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center justify-between bg-surface px-5 py-4 active:bg-surface-secondary ${
        showDivider ? "border-b border-divider" : ""
      }`}
    >
      <Text className="font-medium text-base text-foreground">{label}</Text>
      <View className="flex-row items-center gap-2">
        {value && (
          <Text className="font-sans text-md text-text-secondary underline">
            {value}
          </Text>
        )}
        <Svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          style={{ transform: [{ scaleX: isRTL ? -1 : 1 }] }}
        >
          <Path
            d="M9 18l6-6-6-6"
            stroke={chevronColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme, toggleTheme } = useAppTheme();
  const { language, isRTL, t, toggleLanguage } = useLanguage();
  const { selectedCountry } = useCountry();
  const { signOut } = useAuth();

  const iconColor = isDark ? "#F5F5F5" : "#222222";
  const chevronColor = theme.colors.textSecondary;

  const handleLogout = () => {
    signOut();
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <View
        className="flex-row items-center gap-3 bg-surface px-4 pb-3 border-b border-divider"
        style={{ paddingTop: insets.top + 10 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full active:bg-surface-secondary"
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

        <Text className="font-semibold text-lg text-foreground">
          {t("account.settings")}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-background-secondary"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        <View>
          <SettingsRow
            label={t("account.accountInfo")}
            showDivider
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
          <SettingsRow
            label={t("account.savedAddresses")}
            showDivider
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
          <SettingsRow
            label={t("account.changeEmail")}
            showDivider
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
          <SettingsRow
            label={t("account.changePassword")}
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
        </View>

        <View className="h-2.5 bg-background-secondary" />

        <View>
          <SettingsRow
            label={t("account.notifications")}
            value={t("account.enabled")}
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
        </View>

        <View className="h-2.5 bg-background-secondary" />

        <View>
          <SettingsRow
            label={t("account.language")}
            value={language === "ar" ? t("home.arabic") : t("home.english")}
            onPress={toggleLanguage}
            showDivider
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
          <SettingsRow
            label={t("account.country")}
            value={
              selectedCountry ? t(`countries.${selectedCountry.code}`) : ""
            }
            showDivider
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
          <SettingsRow
            label={t("account.appearance")}
            value={isDark ? t("home.dark") : t("home.light")}
            onPress={toggleTheme}
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
        </View>

        <View className="h-2.5 bg-background-secondary" />

        <View>
          <SettingsRow
            label={t("account.signOut")}
            onPress={handleLogout}
            isRTL={isRTL}
            chevronColor={chevronColor}
          />
        </View>
      </ScrollView>
    </View>
  );
}
