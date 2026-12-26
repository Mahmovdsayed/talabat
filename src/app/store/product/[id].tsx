import { STORE_SEARCH_ITEMS } from "@/constants/store";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface SideOption {
  id: string;
  labelKey:
    | "product.sideHummus"
    | "product.coleslaw"
    | "product.sideTabbouleh"
    | "product.sideFattoush";
  price: number;
  popular?: boolean;
}

const SIDE_OPTIONS: readonly SideOption[] = [
  { id: "hummus", labelKey: "product.sideHummus", price: 10, popular: true },
  { id: "coleslaw", labelKey: "product.coleslaw", price: 7 },
  { id: "tabbouleh", labelKey: "product.sideTabbouleh", price: 10 },
  { id: "fattoush", labelKey: "product.sideFattoush", price: 10 },
];

function RequiredSandwichSection({
  title,
  selected,
  onSelect,
}: {
  title: string;
  selected: boolean;
  onSelect: () => void;
}) {
  const { t } = useLanguage();
  const { theme } = useAppTheme();

  return (
    <View className="px-4 pt-5 pb-3 border-b-4 border-background-secondary gap-3">
      <View className="flex-row items-center justify-between">
        <View className="gap-0.5">
          <Text
            className="text-lg text-foreground"
            style={{ fontWeight: "700" }}
          >
            {title}
          </Text>
          <Text className="text-xs text-text-secondary">{t("product.done")}</Text>
        </View>
        <View className="rounded-md bg-foreground px-2.5 py-1">
          <Text
            className="text-xs text-background"
            style={{ fontWeight: "700" }}
          >
            {t("product.required")}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={onSelect}
        className="flex-row items-center justify-between py-2.5"
      >
        <Text className="text-base text-foreground">
          {t("product.chickenShawarma")}
        </Text>
        <View
          className="h-5 w-5 rounded-full border-2 items-center justify-center"
          style={{
            borderColor: selected
              ? theme.colors.text
              : theme.colors.borderStrong,
          }}
        >
          {selected && (
            <View className="h-2.5 w-2.5 rounded-full bg-foreground" />
          )}
        </View>
      </Pressable>
    </View>
  );
}

export default function ProductDetailScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { addItem } = useCart();

  const item = STORE_SEARCH_ITEMS.find((entry) => entry.id === id);
  const title = item ? t(item.nameKey) : t("product.comboTitle");
  const subtitle = item ? t(item.descKey) : t("product.comboSubtitle");
  const heroImage =
    item?.image ?? require("../../../../assets/images/food-shawarma.jpg");
  const basePrice = item?.price ?? 30;
  const currency = selectedCountry?.currency ?? "AED";

  const [quickChoice, setQuickChoice] = useState<string | null>(null);
  const [firstSandwich, setFirstSandwich] = useState<string | null>(
    "chicken",
  );
  const [secondSandwich, setSecondSandwich] = useState<string | null>(
    "chicken",
  );
  const [extraGarlic, setExtraGarlic] = useState(false);
  const [selectedSides, setSelectedSides] = useState<string[]>([
    "hummus",
    "tabbouleh",
  ]);
  const [quantity, setQuantity] = useState(1);
  const [drinks, setDrinks] = useState<Record<string, number>>({});

  const isRequiredComplete = Boolean(firstSandwich && secondSandwich);

  const sidesTotal = selectedSides.reduce((sum, sideId) => {
    const found = SIDE_OPTIONS.find((s) => s.id === sideId);
    return sum + (found?.price ?? 0);
  }, 0);
  const drinksTotal =
    ((drinks["dew"] ?? 0) + (drinks["diet-pepsi"] ?? 0)) * 7;
  const unitPrice = basePrice + sidesTotal;
  const totalPrice = unitPrice * quantity + drinksTotal;

  const handleSelectQuickChoice = (choiceId: string) => {
    setQuickChoice(choiceId);
    setFirstSandwich("chicken");
    setSecondSandwich("chicken");
  };

  const toggleSide = (sideId: string) => {
    setSelectedSides((prev) => {
      if (prev.includes(sideId)) {
        return prev.filter((itemId) => itemId !== sideId);
      }
      if (prev.length >= 2) {
        return prev;
      }
      return [...prev, sideId];
    });
  };

  const addDrink = (drinkId: string) => {
    setDrinks((prev) => ({ ...prev, [drinkId]: (prev[drinkId] ?? 0) + 1 }));
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: "",
          headerStyle: { backgroundColor: "transparent" },
          headerShadowVisible: false,
          headerTintColor: theme.colors.text,
          headerLeft: () => (
            <Pressable
              onPress={() => router.back()}
              hitSlop={8}
              style={{
                height: 36,
                width: 36,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SymbolView
                name="xmark"
                size={16}
                weight="semibold"
                tintColor={theme.colors.text}
              />
            </Pressable>
          ),
        }}
      />

      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        bounces
        nestedScrollEnabled
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: insets.bottom + 124 }}
      >
        <View className="h-64 w-full bg-surface-secondary">
          <Image
            source={heroImage}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
        </View>

        <View className="px-4 pt-5 pb-4 gap-1.5">
          <View className="flex-row">
            <Text
              className="text-2xl text-foreground"
              style={{ fontWeight: "800" }}
            >
              {title}
            </Text>
          </View>
          <Text
            className="text-sm text-text-secondary"
            style={{
              lineHeight: 20,
              writingDirection: isRTL ? "rtl" : "ltr",
            }}
          >
            {subtitle}
          </Text>
        </View>

        <View
          className="px-4 py-4 gap-3"
          style={{ backgroundColor: isDark ? "#2A1D16" : "#FFF1EA" }}
        >
          <View className="gap-0.5">
            <View className="flex-row">
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("product.quickChoicesTitle")}
              </Text>
            </View>
            <View className="flex-row">
              <Text className="text-xs text-text-secondary">
                {t("product.quickChoicesSubtitle")}
              </Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10 }}
          >
            {[
              {
                id: "q1",
                badge: t("product.orders4k"),
                body: t("product.quickItem1"),
              },
              {
                id: "q2",
                badge: t("product.orders2k"),
                body: t("product.quickItem2"),
              },
            ].map((choice) => {
              const selected = quickChoice === choice.id;
              return (
                <Pressable
                  key={choice.id}
                  onPress={() => handleSelectQuickChoice(choice.id)}
                  className="w-56 rounded-xl bg-surface p-3.5 gap-2.5"
                  style={{
                    borderWidth: selected ? 1.5 : 1,
                    borderColor: selected
                      ? theme.colors.primary
                      : theme.colors.border,
                  }}
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-1 rounded-md bg-primary-light px-2 py-0.5">
                      <SymbolView
                        name="flame.fill"
                        size={11}
                        tintColor={theme.colors.primary}
                      />
                      <Text
                        className="text-xs text-primary"
                        style={{ fontWeight: "700" }}
                      >
                        {choice.badge}
                      </Text>
                    </View>

                    <View
                      className="h-5 w-5 rounded-full items-center justify-center"
                      style={{
                        backgroundColor: selected
                          ? theme.colors.primary
                          : "transparent",
                        borderWidth: selected ? 0 : 1.5,
                        borderColor: theme.colors.borderStrong,
                      }}
                    >
                      {selected && (
                        <SymbolView
                          name="checkmark"
                          size={10}
                          weight="bold"
                          tintColor="#FFFFFF"
                        />
                      )}
                    </View>
                  </View>

                  <Text
                    className="text-sm text-foreground"
                    style={{
                      lineHeight: 20,
                      writingDirection: isRTL ? "rtl" : "ltr",
                    }}
                  >
                    {choice.body}
                  </Text>

                  <Text className="text-xs text-text-secondary">
                    {currency} 0.00
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <RequiredSandwichSection
          title={t("product.firstSandwich")}
          selected={firstSandwich === "chicken"}
          onSelect={() => setFirstSandwich("chicken")}
        />

        <RequiredSandwichSection
          title={t("product.secondSandwich")}
          selected={secondSandwich === "chicken"}
          onSelect={() => setSecondSandwich("chicken")}
        />

        <View className="px-4 pt-5 pb-3 border-b-4 border-background-secondary gap-3">
          <View className="flex-row items-center justify-between">
            <View className="gap-0.5">
              <Text
                className="text-lg text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("product.addOn")}
              </Text>
              <Text className="text-xs text-text-secondary">
                {t("product.chooseUpTo1")}
              </Text>
            </View>
            <View className="rounded-md bg-surface-tertiary px-2.5 py-1">
              <Text
                className="text-xs text-text-secondary"
                style={{ fontWeight: "600" }}
              >
                {t("product.optional")}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={() => setExtraGarlic((prev) => !prev)}
            className="flex-row items-center justify-between py-2.5"
          >
            <View className="flex-row items-center gap-3">
              <View className="h-11 w-11 rounded-full bg-surface-secondary border border-border items-center justify-center">
                <SymbolView
                  name="drop.fill"
                  size={16}
                  tintColor={theme.colors.textSecondary}
                />
              </View>
              <View className="gap-1">
                <Text
                  className="text-base text-foreground"
                  style={{ fontWeight: "600" }}
                >
                  {t("product.extraGarlic")}
                </Text>
                <View className="flex-row self-start items-center gap-1 rounded bg-primary-light px-1.5 py-0.5">
                  <SymbolView
                    name="flame.fill"
                    size={10}
                    tintColor={theme.colors.primary}
                  />
                  <Text
                    className="text-xs text-primary"
                    style={{ fontWeight: "700" }}
                  >
                    {t("product.popular")}
                  </Text>
                </View>
              </View>
            </View>

            <View
              className="h-5 w-5 rounded items-center justify-center border"
              style={{
                backgroundColor: extraGarlic
                  ? theme.colors.text
                  : "transparent",
                borderColor: extraGarlic
                  ? theme.colors.text
                  : theme.colors.borderStrong,
              }}
            >
              {extraGarlic && (
                <SymbolView
                  name="checkmark"
                  size={11}
                  weight="bold"
                  tintColor={theme.colors.background}
                />
              )}
            </View>
          </Pressable>
        </View>

        <View className="px-4 pt-5 pb-3 border-b-4 border-background-secondary gap-2">
          <View className="flex-row items-center justify-between mb-1">
            <View className="gap-0.5">
              <Text
                className="text-lg text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("product.choiceOfSides")}
              </Text>
              <Text className="text-xs text-text-secondary">
                {t("product.chooseUpTo2")}
              </Text>
            </View>
            <View className="rounded-md bg-surface-tertiary px-2.5 py-1">
              <Text
                className="text-xs text-text-secondary"
                style={{ fontWeight: "600" }}
              >
                {t("product.optional")}
              </Text>
            </View>
          </View>

          {SIDE_OPTIONS.map((side, index) => {
            const checked = selectedSides.includes(side.id);
            return (
              <Pressable
                key={side.id}
                onPress={() => toggleSide(side.id)}
                className={`flex-row items-center justify-between py-3 ${
                  index < SIDE_OPTIONS.length - 1
                    ? "border-b border-divider"
                    : ""
                }`}
              >
                <View className="gap-1">
                  <Text
                    className="text-base text-foreground"
                    style={{ fontWeight: "500" }}
                  >
                    {t(side.labelKey)}
                  </Text>
                  {side.popular && (
                    <View className="flex-row self-start items-center gap-1 rounded bg-primary-light px-1.5 py-0.5">
                      <SymbolView
                        name="flame.fill"
                        size={10}
                        tintColor={theme.colors.primary}
                      />
                      <Text
                        className="text-xs text-primary"
                        style={{ fontWeight: "700" }}
                      >
                        {t("product.popular")}
                      </Text>
                    </View>
                  )}
                </View>

                <View className="flex-row items-center gap-3">
                  <Text className="text-sm text-text-secondary">
                    {currency} {side.price.toFixed(2)}
                  </Text>
                  <View
                    className="h-5 w-5 rounded items-center justify-center border"
                    style={{
                      backgroundColor: checked
                        ? theme.colors.text
                        : "transparent",
                      borderColor: checked
                        ? theme.colors.text
                        : theme.colors.borderStrong,
                    }}
                  >
                    {checked && (
                      <SymbolView
                        name="checkmark"
                        size={11}
                        weight="bold"
                        tintColor={theme.colors.background}
                      />
                    )}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View className="pt-5 gap-3">
          <View className="px-4 gap-0.5">
            <View className="flex-row">
              <Text
                className="text-lg text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("product.oftenOrdered")}
              </Text>
            </View>
            <View className="flex-row">
              <Text className="text-xs text-text-secondary">
                {t("product.oftenOrderedSub")}
              </Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
          >
            {[
              { id: "dew", label: t("product.mountainDew"), tint: "#16A34A" },
              {
                id: "diet-pepsi",
                label: t("product.dietPepsi"),
                tint: "#2563EB",
              },
            ].map((drink) => {
              const count = drinks[drink.id] ?? 0;
              return (
                <View
                  key={drink.id}
                  className="w-40 rounded-2xl border border-border bg-surface p-3 gap-2.5"
                >
                  <View className="h-24 items-center justify-center rounded-xl bg-surface-secondary">
                    <SymbolView
                      name="takeoutbag.and.cup.and.straw.fill"
                      size={36}
                      tintColor={drink.tint}
                    />
                  </View>
                  <Text
                    numberOfLines={1}
                    className="text-sm text-foreground"
                    style={{ fontWeight: "700" }}
                  >
                    {drink.label}
                  </Text>
                  <Text className="text-sm text-foreground">
                    {currency} 7.00
                  </Text>
                  <Pressable
                    onPress={() => addDrink(drink.id)}
                    className="h-9 flex-row items-center justify-center gap-1 rounded-full bg-primary active:opacity-90"
                  >
                    <SymbolView
                      name="plus"
                      size={12}
                      weight="bold"
                      tintColor="#FFFFFF"
                    />
                    <Text
                      className="text-sm text-white"
                      style={{ fontWeight: "700" }}
                    >
                      {count > 0 ? `${t("product.add")} ${count}` : t("product.add")}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </ScrollView>
        </View>
      </ScrollView>

      <View
        className="absolute bottom-0 left-0 right-0 bg-surface border-t border-divider px-4 pt-3 gap-2"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        {!isRequiredComplete && (
          <Text className="text-center text-xs text-text-secondary">
            {t("product.selectRequired")}
          </Text>
        )}

        <View className="flex-row items-center gap-3">
          <View className="h-12 flex-row items-center gap-4 px-2">
            <Pressable
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              hitSlop={8}
              className="active:opacity-70"
            >
              <SymbolView
                name="minus"
                size={16}
                weight="semibold"
                tintColor={
                  quantity > 1
                    ? theme.colors.primary
                    : theme.colors.textTertiary
                }
              />
            </Pressable>
            <Text
              className="text-base text-foreground min-w-5 text-center"
              style={{ fontWeight: "700" }}
            >
              {quantity}
            </Text>
            <Pressable
              onPress={() => setQuantity((q) => q + 1)}
              hitSlop={8}
              className="active:opacity-70"
            >
              <SymbolView
                name="plus"
                size={16}
                weight="semibold"
                tintColor={theme.colors.primary}
              />
            </Pressable>
          </View>

          <Pressable
            disabled={!isRequiredComplete}
            onPress={() => {
              addItem(
                {
                  id: item?.id ?? "shawarma-combo",
                  name: title,
                  price: unitPrice,
                  image: heroImage,
                },
                quantity,
              );
              router.back();
            }}
            className={`flex-1 h-12 flex-row items-center justify-between rounded-full px-5 ${
              isRequiredComplete
                ? "bg-primary active:opacity-90"
                : "bg-default"
            }`}
          >
            <Text
              className={`text-base ${
                isRequiredComplete ? "text-white" : "text-text-tertiary"
              }`}
              style={{ fontWeight: "700" }}
            >
              {t("product.addItem")}
            </Text>
            <Text
              className={`text-base ${
                isRequiredComplete ? "text-white" : "text-text-tertiary"
              }`}
              style={{ fontWeight: "700" }}
            >
              {currency} {totalPrice.toFixed(2)}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
