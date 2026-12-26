import { NativeButton } from "@/components/native/NativeButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Stack, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import type { ReactNode } from "react";
import { useState } from "react";
import { Pressable, ScrollView, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path } from "react-native-svg";

type PaymentMethod = "apple" | "card" | "new-card" | "cash";

const SERVICE_FEE = 1.5;
const DELIVERY_SAVING = 6.9;
const AVAILABLE_CREDIT = 40;

interface PaymentOptionProps {
  method: PaymentMethod;
  label: string;
  icon: ReactNode;
  selected: boolean;
  onSelect: (method: PaymentMethod) => void;
}

function PaymentOption({
  method,
  label,
  icon,
  selected,
  onSelect,
}: PaymentOptionProps) {
  const { theme } = useAppTheme();

  return (
    <Pressable
      onPress={() => onSelect(method)}
      className="rounded-2xl bg-surface border border-border p-4 flex-row items-center justify-between"
    >
      <View className="flex-row items-center gap-3">
        {icon}
        <Text
          className="text-base text-foreground"
          style={{ fontWeight: "600" }}
        >
          {label}
        </Text>
      </View>
      <View
        className="h-5 w-5 rounded-full items-center justify-center"
        style={{
          borderWidth: 2,
          borderColor: selected ? theme.colors.text : theme.colors.borderStrong,
        }}
      >
        {selected && <View className="h-2.5 w-2.5 rounded-full bg-foreground" />}
      </View>
    </Pressable>
  );
}

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { user } = useAuth();
  const { items, totalItems, totalPrice, placeOrder } = useCart();

  const [tip, setTip] = useState<number>(4);
  const [useCredit, setUseCredit] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");

  const currency = selectedCountry?.currency ?? "AED";
  const storeName = items[0]?.storeName ?? "CUP N GO COFFEE";
  const addressLabel =
    user.location?.label ??
    (selectedCountry ? t(`cities.${selectedCountry.code}`) : "Doha");
  const subtotal = totalPrice > 0 ? totalPrice : 50;
  const creditDeduction = useCredit
    ? Math.min(AVAILABLE_CREDIT, subtotal + SERVICE_FEE + tip)
    : 0;
  const finalTotal = Math.max(0, subtotal + SERVICE_FEE + tip - creditDeduction);
  const paymentOptions: {
    method: PaymentMethod;
    label: string;
    icon: ReactNode;
  }[] = [
    {
      method: "apple",
      label: t("checkout.applePay"),
      icon: (
        <SymbolView
          name="apple.logo"
          size={18}
          tintColor={theme.colors.text}
        />
      ),
    },
    {
      method: "card",
      label: "xxxx 0069",
      icon: (
        <Svg width={26} height={18} viewBox="0 0 26 18">
          <Circle cx={9} cy={9} r={7} fill="#EB001B" />
          <Circle cx={17} cy={9} r={7} fill="#F79E1B" opacity={0.9} />
        </Svg>
      ),
    },
    {
      method: "new-card",
      label: t("checkout.addNewCard"),
      icon: (
        <SymbolView
          name="plus.circle"
          size={20}
          tintColor={theme.colors.text}
        />
      ),
    },
    {
      method: "cash",
      label: t("checkout.cash"),
      icon: (
        <SymbolView
          name="banknote"
          size={20}
          tintColor={theme.colors.text}
        />
      ),
    },
  ];

  const handlePlaceOrder = () => {
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes().toString().padStart(2, "0");
    const period = hours >= 12 ? "pm" : "am";
    const h12 = hours % 12 === 0 ? 12 : hours % 12;

    placeOrder({
      id: `ord-${Date.now()}`,
      storeName,
      total: finalTotal,
      eta: "15 to 30",
      placedAt: `${h12}:${mins}${period}`,
      itemsCount: Math.max(1, totalItems),
    });

    router.replace("/(tabs)/orders");
  };

  return (
    <View className="flex-1 bg-background-secondary">
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack.Screen options={{ headerShown: false }} />

      <View
        className="flex-row items-center gap-3 px-4 pb-3 bg-surface border-b border-divider"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full active:bg-surface-secondary"
        >
          <SymbolView
            name={isRTL ? "chevron.right" : "arrow.left"}
            size={20}
            weight="semibold"
            tintColor={theme.colors.text}
          />
        </Pressable>

        <View className="flex-1">
          <Text
            className="text-lg text-foreground"
            style={{ fontWeight: "700" }}
          >
            {t("checkout.title")}
          </Text>
          <Text
            numberOfLines={1}
            className="text-xs text-text-secondary"
            style={{ fontWeight: "500" }}
          >
            {storeName}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerStyle={{
          padding: 16,
          gap: 14,
          paddingBottom: insets.bottom + 148,
        }}
      >
        <View className="rounded-2xl bg-surface border border-border overflow-hidden">
          <View
            className="h-28 w-full items-center justify-center relative"
            style={{ backgroundColor: isDark ? "#232A2E" : "#EEF3F6" }}
          >
            <Svg width="100%" height={112} viewBox="0 0 360 112">
              <Path
                d="M0 78 L140 50 L240 62 L360 22"
                stroke={isDark ? "#353E45" : "#FFFFFF"}
                strokeWidth={14}
                fill="none"
              />
              <Path
                d="M90 0 L195 112"
                stroke={isDark ? "#353E45" : "#FFFFFF"}
                strokeWidth={10}
                fill="none"
              />
              <Circle cx={180} cy={76} r={14} fill="rgba(35,133,209,0.22)" />
              <Circle cx={180} cy={76} r={6} fill="#2385D1" />
            </Svg>
            <View className="absolute top-4">
              <Svg width={30} height={36} viewBox="0 0 36 44">
                <Path
                  d="M18 0C8.06 0 0 8.06 0 18c0 12.6 18 26 18 26s18-13.4 18-26C36 8.06 27.94 0 18 0z"
                  fill={theme.colors.primary}
                />
                <Circle cx={18} cy={18} r={6} fill="#FFFFFF" />
              </Svg>
            </View>
          </View>

          <View className="p-4 flex-row items-center justify-between gap-3">
            <View className="flex-row items-start gap-3 flex-1">
              <SymbolView
                name="mappin.and.ellipse"
                size={18}
                tintColor={theme.colors.text}
              />
              <View className="flex-1 gap-0.5">
                <Text
                  className="text-base text-foreground"
                  style={{ fontWeight: "700" }}
                >
                  {addressLabel}
                </Text>
                <Text className="text-xs text-text-secondary">
                  {t("checkout.mobileNumber")}: {user.phone || "01100000000"}
                </Text>
              </View>
            </View>

            <Pressable className="active:opacity-70">
              <Text
                className="text-sm text-foreground underline"
                style={{ fontWeight: "600" }}
              >
                {t("checkout.change")}
              </Text>
            </Pressable>
          </View>
        </View>

        <View className="rounded-2xl bg-surface border border-border p-4 flex-row items-center gap-3">
          <SymbolView
            name="bicycle"
            size={20}
            tintColor={theme.colors.text}
          />
          <View className="gap-0.5">
            <Text
              className="text-base text-foreground"
              style={{ fontWeight: "700" }}
            >
              {t("checkout.delivery")}
            </Text>
            <Text className="text-xs text-text-secondary">
              {t("checkout.arrivingApprox")}
            </Text>
          </View>
        </View>

        <View className="rounded-2xl bg-surface border border-border p-4 gap-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 rounded-full bg-primary-light items-center justify-center">
              <SymbolView
                name="bicycle"
                size={18}
                tintColor={theme.colors.primary}
              />
            </View>
            <View className="flex-1 gap-0.5">
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("checkout.tipTitle")}
              </Text>
              <Text className="text-xs text-text-secondary">
                {t("checkout.tipSubtitle")}
              </Text>
            </View>
          </View>

          <View className="flex-row gap-2.5">
            {[2, 4].map((amount) => {
              const selected = tip === amount;
              return (
                <Pressable
                  key={amount}
                  onPress={() => setTip(amount)}
                  className="rounded-full px-4 py-2 active:opacity-80"
                  style={{
                    backgroundColor: selected
                      ? theme.colors.primaryLight
                      : theme.colors.surface,
                    borderWidth: 1,
                    borderColor: selected
                      ? theme.colors.primary
                      : theme.colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: selected
                        ? theme.colors.primary
                        : theme.colors.text,
                      fontSize: 13,
                      fontWeight: "600",
                    }}
                  >
                    {currency} {amount}
                  </Text>
                </Pressable>
              );
            })}

            <Pressable
              onPress={() => setTip(0)}
              className="flex-row items-center gap-1.5 rounded-full px-4 py-2 active:opacity-80"
              style={{
                backgroundColor:
                  tip === 0 ? theme.colors.primaryLight : theme.colors.surface,
                borderWidth: 1,
                borderColor:
                  tip === 0 ? theme.colors.primary : theme.colors.border,
              }}
            >
              <Text
                style={{
                  color: tip === 0 ? theme.colors.primary : theme.colors.text,
                  fontSize: 13,
                  fontWeight: "600",
                }}
              >
                {t("checkout.custom")}
              </Text>
              <SymbolView
                name="pencil"
                size={12}
                tintColor={
                  tip === 0 ? theme.colors.primary : theme.colors.textSecondary
                }
              />
            </Pressable>
          </View>
        </View>

        <View className="gap-2.5 pt-1">
          <View className="flex-row">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "800" }}
            >
              {t("checkout.payWith")}
            </Text>
          </View>

          <View className="rounded-2xl bg-surface border border-border p-4 flex-row items-center justify-between">
            <View className="gap-0.5">
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "600" }}
              >
                {t("checkout.useCredit")}
              </Text>
              <Text className="text-xs text-text-secondary">
                {t("checkout.availableCredit")}: {currency}{" "}
                {AVAILABLE_CREDIT.toFixed(2)}
              </Text>
            </View>
            <Switch
              value={useCredit}
              onValueChange={setUseCredit}
              trackColor={{
                false: theme.colors.borderStrong,
                true: theme.colors.primary,
              }}
            />
          </View>

          {paymentOptions.map((option) => (
            <PaymentOption
              key={option.method}
              {...option}
              selected={paymentMethod === option.method}
              onSelect={setPaymentMethod}
            />
          ))}
        </View>

        <View className="gap-2.5 pt-2">
          <View className="flex-row">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "800" }}
            >
              {t("checkout.paymentSummary")}
            </Text>
          </View>

          <View className="gap-2">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-text-secondary">
                {t("checkout.subtotal")}
              </Text>
              <Text className="text-sm text-foreground">
                {currency} {subtotal.toFixed(2)}
              </Text>
            </View>

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-1.5">
                <Text
                  className="text-sm"
                  style={{ color: "#7016E8", fontWeight: "600" }}
                >
                  {t("checkout.freeDelivery")}
                </Text>
                <View
                  className="rounded px-1.5 py-0.5"
                  style={{ backgroundColor: "#7016E8" }}
                >
                  <Text
                    className="text-white"
                    style={{ fontSize: 9, lineHeight: 11, fontWeight: "800" }}
                  >
                    {t("home.pro")}
                  </Text>
                </View>
              </View>
              <Text
                className="text-sm line-through"
                style={{ color: "#7016E8" }}
              >
                {currency} {DELIVERY_SAVING.toFixed(2)}
              </Text>
            </View>

            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-text-secondary">
                {t("checkout.serviceFee")}
              </Text>
              <Text className="text-sm text-foreground">
                {currency} {SERVICE_FEE.toFixed(2)}
              </Text>
            </View>

            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-text-secondary">
                {t("checkout.riderTip")}
              </Text>
              <Text className="text-sm text-foreground">
                {currency} {tip.toFixed(2)}
              </Text>
            </View>

            <View className="h-px bg-divider my-1" />

            <View className="flex-row items-center justify-between">
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "800" }}
              >
                {t("checkout.totalAmount")}
              </Text>
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "800" }}
              >
                {currency} {finalTotal.toFixed(2)}
              </Text>
            </View>
          </View>

          <Text className="text-xs text-text-secondary pt-2 leading-4">
            {t("checkout.termsPrefix")}
            <Text className="underline text-foreground">
              {t("checkout.termsLink")}
            </Text>
          </Text>
        </View>
      </ScrollView>

      <View
        className="absolute bottom-0 left-0 right-0 bg-surface border-t border-divider"
        style={{ paddingBottom: insets.bottom + 10 }}
      >
        <View
          className="flex-row items-center justify-center gap-2 py-2 px-4"
          style={{ backgroundColor: isDark ? "#231B3E" : "#EFEAFF" }}
        >
          <View
            className="rounded px-1.5 py-0.5"
            style={{ backgroundColor: "#7016E8" }}
          >
            <Text
              className="text-white"
              style={{ fontSize: 9, lineHeight: 11, fontWeight: "800" }}
            >
              {t("home.pro")}
            </Text>
          </View>
          <Text
            className="text-xs"
            style={{
              color: isDark ? "#DDD6FE" : "#4C1D95",
              fontWeight: "600",
            }}
          >
            {t("checkout.savingWithPro")} {currency}{" "}
            {DELIVERY_SAVING.toFixed(2)} {t("checkout.withPro")}
          </Text>
        </View>

        <View className="px-4 pt-3">
          {paymentMethod === "apple" ? (
            <Pressable
              onPress={handlePlaceOrder}
              className="h-13 flex-row items-center justify-center gap-2 rounded-xl bg-black active:opacity-90"
            >
              <SymbolView name="apple.logo" size={18} tintColor="#FFFFFF" />
              <Text
                className="text-base text-white"
                style={{ fontWeight: "700" }}
              >
                {t("checkout.payWithApplePay")}
              </Text>
            </Pressable>
          ) : (
            <NativeButton
              label={t("checkout.placeOrder")}
              onPress={handlePlaceOrder}
            />
          )}
        </View>
      </View>
    </View>
  );
}
