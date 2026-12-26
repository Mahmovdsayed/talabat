import { useAppTheme } from "@/hooks/useAppTheme";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

const PURPLE = "#7016E8";

export default function PayScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();

  const currency = selectedCountry?.currency ?? "QAR";

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: insets.bottom + 110 }}
      >
        <View
          style={{
            backgroundColor: theme.colors.primary,
            paddingTop: insets.top + 8,
          }}
        >
          <View className="px-4 pb-5 gap-5">
            <View className="flex-row items-center justify-between">
              <Text
                className="text-xl text-white"
                style={{ fontWeight: "700" }}
              >
                {t("pay.title")}
              </Text>

              <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-85">
                <SymbolView
                  name="headphones"
                  size={17}
                  weight="medium"
                  tintColor="#222222"
                />
              </Pressable>
            </View>

            <View className="flex-row items-end justify-between px-1">
              <View className="gap-1">
                <View className="flex-row items-center gap-1.5">
                  <Text
                    className="text-sm text-white/90"
                    style={{ fontWeight: "500" }}
                  >
                    {t("pay.creditBalance")}
                  </Text>
                  <SymbolView
                    name="info.circle"
                    size={13}
                    tintColor="rgba(255,255,255,0.9)"
                  />
                </View>
                <Text
                  className="text-2xl text-white"
                  style={{ fontWeight: "800" }}
                >
                  {currency} 4.00
                </Text>
              </View>

              <Pressable className="active:opacity-80 pb-1">
                <Text
                  className="text-base text-white underline"
                  style={{ fontWeight: "600" }}
                >
                  {t("pay.topUp")}
                </Text>
              </Pressable>
            </View>
          </View>

          <Svg
            width="100%"
            height={16}
            viewBox="0 0 390 16"
            preserveAspectRatio="none"
          >
            <Path
              d="M0,8 Q98,0 195,8 T390,8 L390,16 L0,16 Z"
              fill={theme.colors.background}
            />
          </Svg>
        </View>

        <View className="px-4 pt-4 gap-6">
          <View
            className="rounded-2xl p-4 flex-row items-center justify-between gap-3"
            style={{ backgroundColor: isDark ? "#5A12BC" : PURPLE }}
          >
            <View className="flex-1 gap-1.5">
              <View className="flex-row self-start items-center gap-1.5 rounded-md bg-white px-2 py-0.5">
                <Text
                  style={{
                    color: PURPLE,
                    fontSize: 10,
                    fontWeight: "900",
                  }}
                >
                  {t("home.pro")}
                </Text>
                <Text
                  style={{
                    color: "#222222",
                    fontSize: 10,
                    fontWeight: "700",
                  }}
                >
                  {t("pay.familyPlan")}
                </Text>
              </View>
              <Text
                className="text-lg text-white"
                style={{ fontWeight: "800", lineHeight: 22 }}
              >
                {t("pay.familyTitle")}
              </Text>
              <Text
                className="text-xs text-white/85"
                style={{
                  lineHeight: 16,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {t("pay.familySubtitle")}
              </Text>
            </View>

            <Pressable className="rounded-full bg-white px-4 py-2 active:opacity-85">
              <Text
                style={{
                  color: "#222222",
                  fontSize: 13,
                  fontWeight: "700",
                }}
              >
                {t("pay.invite")}
              </Text>
            </Pressable>
          </View>

          <View className="gap-3">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 gap-0.5">
                <Text
                  className="text-xl text-foreground"
                  style={{ fontWeight: "800" }}
                >
                  {t("pay.paymentMethods")}
                </Text>
                <Text
                  className="text-xs text-text-secondary"
                  style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
                >
                  {t("pay.paymentSafeNote")}
                </Text>
              </View>

              <Pressable className="active:opacity-70">
                <Text
                  className="text-sm text-foreground underline"
                  style={{ fontWeight: "600" }}
                >
                  {t("pay.manage")}
                </Text>
              </Pressable>
            </View>

            <View className="flex-row gap-3">
              <Pressable className="flex-1 rounded-2xl border border-border bg-surface p-3.5 justify-between h-28 active:opacity-85">
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2">
                    <Text
                      style={{
                        color: "#1A1F71",
                        fontSize: 13,
                        fontWeight: "900",
                      }}
                    >
                      VISA
                    </Text>
                    <View className="rounded bg-surface-secondary px-1.5 py-0.5">
                      <Text
                        className="text-xs text-text-secondary"
                        style={{ fontWeight: "600" }}
                      >
                        {t("pay.primary")}
                      </Text>
                    </View>
                  </View>
                  <SymbolView
                    name={isRTL ? "chevron.left" : "chevron.right"}
                    size={12}
                    weight="semibold"
                    tintColor={theme.colors.textSecondary}
                  />
                </View>

                <View className="gap-0.5">
                  <Text
                    className="text-sm text-foreground"
                    style={{ fontWeight: "700" }}
                  >
                    •••• 0069
                  </Text>
                  <Text className="text-xs text-text-tertiary">
                    {t("pay.expires")} 08/28
                  </Text>
                </View>
              </Pressable>

              <Pressable className="flex-1 rounded-2xl border border-border bg-surface p-3.5 items-center justify-center gap-2 h-28 active:opacity-85">
                <SymbolView
                  name="plus"
                  size={20}
                  weight="medium"
                  tintColor={theme.colors.text}
                />
                <Text
                  className="text-sm text-foreground"
                  style={{ fontWeight: "700" }}
                >
                  {t("pay.addNewCard")}
                </Text>
              </Pressable>
            </View>
          </View>

          <View className="gap-3">
            <View className="flex-row">
              <Text
                className="text-xl text-foreground"
                style={{ fontWeight: "800" }}
              >
                {t("pay.transactionsTitle")}
              </Text>
            </View>

            <View className="flex-row">
              <Text className="text-xs text-text-secondary">
                {t("pay.august")}
              </Text>
            </View>

            <Pressable className="flex-row items-center justify-between py-2 active:opacity-80">
              <View className="flex-row items-center gap-3">
                <View
                  className="h-11 w-11 rounded-full items-center justify-center"
                  style={{ backgroundColor: isDark ? "#193B28" : "#E8F6ED" }}
                >
                  <SymbolView
                    name="arrow.turn.up.right"
                    size={16}
                    weight="semibold"
                    tintColor="#168A45"
                  />
                </View>

                <View className="gap-0.5">
                  <Text
                    className="text-base text-foreground"
                    style={{ fontWeight: "700" }}
                  >
                    {t("pay.refund")}
                  </Text>
                  <Text className="text-xs text-text-secondary">
                    07 {t("pay.august")} 2026
                  </Text>
                </View>
              </View>

              <View className="items-end gap-1">
                <Text
                  className="text-sm text-foreground"
                  style={{ fontWeight: "700" }}
                >
                  {currency} 4.00
                </Text>
                <View
                  className="rounded px-2 py-0.5"
                  style={{ backgroundColor: isDark ? "#3D3018" : "#FFF5DC" }}
                >
                  <Text
                    style={{
                      color: isDark ? "#FFD06B" : "#A96B00",
                      fontSize: 10,
                      fontWeight: "600",
                    }}
                  >
                    {t("pay.detailsAvailable")}
                  </Text>
                </View>
              </View>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
