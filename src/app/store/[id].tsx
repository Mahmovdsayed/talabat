import { STORE_PRODUCTS } from "@/constants/store";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, ScrollView, Share, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path, Polygon } from "react-native-svg";

const SAVINGS_THRESHOLD = 45;
const LIME = "#D4FF2B";
const MAROON = "#3D0A14";

type StoreTabKey = "picks" | "combo" | "hot";

export default function StoreScreen() {
  const insets = useSafeAreaInsets();
  const { id, name } = useLocalSearchParams<{ id?: string; name?: string }>();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { addItem, getItemQuantity, totalItems, totalPrice } = useCart();

  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<StoreTabKey>("picks");

  const storeTitle =
    typeof name === "string" && name.trim().length > 0
      ? name.toUpperCase()
      : "CUP N GO COFFEE";
  const currency = selectedCountry?.currency ?? "QAR";
  const iconColor = theme.colors.text;

  const remaining = Math.max(0, SAVINGS_THRESHOLD - totalPrice);
  const progress = Math.min(1, totalPrice / SAVINGS_THRESHOLD);

  const handleAdd = (product: (typeof STORE_PRODUCTS)[number]) => {
    addItem({
      id: product.id,
      name: t(product.nameKey),
      price: product.price,
      image: product.image,
      storeName: storeTitle,
    });
  };

  const handleShare = () => {
    Share.share({ message: storeTitle }).catch(() => {});
  };

  const tabs: { key: StoreTabKey; label: string }[] = [
    { key: "picks", label: t("store.tabPicks") },
    { key: "combo", label: t("store.tabCombo") },
    { key: "hot", label: t("store.tabHot") },
  ];

  const logoText =
    id === "cup-n-go"
      ? "CUP\nN GO"
      : storeTitle
          .split(" ")
          .slice(0, 2)
          .join("\n");

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          headerStyle: { backgroundColor: "transparent" },
          headerTitle: "",
          headerShadowVisible: false,
          headerBackVisible: false,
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
                name={isRTL ? "chevron.right" : "arrow.left"}
                size={18}
                weight="semibold"
                tintColor={iconColor}
              />
            </Pressable>
          ),
          headerRight: () => (
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <Pressable
                onPress={() => setIsFavorite((prev) => !prev)}
                hitSlop={6}
                style={{
                  height: 36,
                  width: 36,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SymbolView
                  name={isFavorite ? "heart.fill" : "heart"}
                  size={18}
                  weight="medium"
                  tintColor={isFavorite ? theme.colors.primary : iconColor}
                />
              </Pressable>

              <Pressable
                onPress={handleShare}
                hitSlop={6}
                style={{
                  height: 36,
                  width: 36,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SymbolView
                  name="square.and.arrow.up"
                  size={17}
                  weight="medium"
                  tintColor={iconColor}
                />
              </Pressable>

              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/store/search",
                    params: { name: storeTitle },
                  })
                }
                hitSlop={6}
                style={{
                  height: 36,
                  width: 36,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SymbolView
                  name="magnifyingglass"
                  size={17}
                  weight="medium"
                  tintColor={iconColor}
                />
              </Pressable>
            </View>
          ),
        }}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
      >
        <View className="relative h-72 w-full bg-surface-secondary">
          <Image
            source={require("../../../assets/images/store-coffee-banner.jpg")}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
          {isDark && (
            <View
              className="absolute inset-0"
              style={{ backgroundColor: "rgba(0, 0, 0, 0.25)" }}
            />
          )}
        </View>

        <View className="px-4 -mt-14 z-10">
          <View
            className="rounded-2xl bg-surface border border-border p-4 gap-3"
            style={{
              shadowColor: "#000000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: isDark ? 0.3 : 0.08,
              shadowRadius: 12,
              elevation: 4,
            }}
          >
            <View className="flex-row items-center gap-3">
              <View className="h-16 w-16 rounded-xl bg-surface-secondary border border-border items-center justify-center p-1.5">
                <Text
                  numberOfLines={2}
                  adjustsFontSizeToFit
                  className="text-center text-foreground"
                  style={{ fontSize: 11, lineHeight: 13, fontWeight: "900" }}
                >
                  {logoText}
                </Text>
              </View>

              <View className="flex-1 gap-0.5">
                <View className="flex-row items-center justify-between gap-2">
                  <Text
                    numberOfLines={1}
                    className="flex-1 text-lg text-foreground"
                    style={{ fontWeight: "800" }}
                  >
                    {storeTitle}
                  </Text>
                  <SymbolView
                    name={isRTL ? "chevron.left" : "chevron.right"}
                    size={15}
                    weight="semibold"
                    tintColor={theme.colors.textSecondary}
                  />
                </View>

                <Text className="text-xs text-text-secondary">
                  {t("store.cuisine")}
                </Text>

                <View className="flex-row items-center gap-1 pt-0.5">
                  <Svg width={14} height={14} viewBox="0 0 24 24" fill="#F5A623">
                    <Path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                  </Svg>
                  <Text
                    className="text-sm text-foreground"
                    style={{ fontWeight: "700" }}
                  >
                    4.7
                  </Text>
                  <Text className="text-xs text-text-secondary">100</Text>
                </View>
              </View>
            </View>

            <View className="flex-row items-center justify-between pt-1">
              <View className="flex-row items-center gap-1.5">
                <SymbolView
                  name="clock"
                  size={13}
                  tintColor={theme.colors.textSecondary}
                />
                <Text
                  className="text-xs text-foreground"
                  style={{ fontWeight: "500" }}
                >
                  {t("store.deliveryTime")}
                </Text>
              </View>

              <View className="flex-row items-center gap-1">
                <SymbolView
                  name="bicycle"
                  size={14}
                  tintColor={theme.colors.textSecondary}
                />
                <Text
                  className="text-xs text-foreground"
                  style={{ fontWeight: "500" }}
                >
                  {t("store.free")}
                </Text>
              </View>

              <View className="flex-row items-center gap-1">
                <Text className="text-xs text-text-secondary">
                  {t("store.deliveredBy")}
                </Text>
                <Text
                  className="text-xs text-primary"
                  style={{ fontWeight: "800" }}
                >
                  talabat
                </Text>
              </View>
            </View>

            <View className="flex-row items-center gap-2 rounded-lg bg-primary-light px-3 py-2">
              <SymbolView
                name="bicycle"
                size={14}
                tintColor={theme.colors.primary}
              />
              <Text
                className="text-xs"
                style={{
                  color: isDark ? "#FFB185" : "#9E3B00",
                  fontWeight: "600",
                }}
              >
                {t("store.freeOrdersBanner")}
              </Text>
            </View>
          </View>
        </View>

        <View className="px-4 pt-4">
          <Pressable
            className="flex-row items-center justify-between rounded-2xl px-4 py-4 active:opacity-90"
            style={{ backgroundColor: isDark ? "#29211A" : "#EFE6DC" }}
          >
            <Text
              className="text-base text-foreground"
              style={{ fontWeight: "600" }}
            >
              {t("store.firstOrderOffer")}
            </Text>

            <View className="flex-row items-center gap-3">
              <Svg width={26} height={26} viewBox="0 0 36 36">
                <Polygon
                  points="18,32 4,14 10,6 26,6 32,14"
                  fill="#FF5A00"
                  stroke={MAROON}
                  strokeWidth={2}
                />
                <Path
                  d="M4 14h28M10 6l8 26 8-26"
                  stroke={MAROON}
                  strokeWidth={1.5}
                />
              </Svg>
              <Text
                className="text-sm text-foreground underline"
                style={{ fontWeight: "700" }}
              >
                {t("store.moreInfo")}
              </Text>
            </View>
          </Pressable>
        </View>

        <View className="mt-4 flex-row items-center border-b border-divider px-4">
          <Pressable className="pe-4 py-3">
            <SymbolView
              name="line.3.horizontal"
              size={18}
              tintColor={theme.colors.textSecondary}
            />
          </Pressable>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 22 }}
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => setActiveTab(tab.key)}
                  className={`py-3 border-b-2 ${
                    isActive ? "border-foreground" : "border-transparent"
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      isActive ? "text-foreground" : "text-text-secondary"
                    }`}
                    style={{ fontWeight: isActive ? "700" : "500" }}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View className="px-4 pt-5 gap-4">
          <View className="gap-1">
            <View className="flex-row">
              <Text
                className="text-xl text-foreground"
                style={{ fontWeight: "800" }}
              >
                {t("store.picksTitle")}
              </Text>
            </View>
            <View className="flex-row">
              <Text className="text-sm text-text-secondary">
                {t("store.picksSubtitle")}
              </Text>
            </View>
          </View>

          <View className="flex-row flex-wrap justify-between gap-y-5">
            {STORE_PRODUCTS.map((item) => {
              const qty = getItemQuantity(item.id);
              return (
                <Pressable
                  key={item.id}
                  onPress={() =>
                    router.push({
                      pathname: "/store/product/[id]",
                      params: { id: item.id },
                    })
                  }
                  className="w-[48%] gap-2 active:opacity-90"
                >
                  <View className="relative h-40 w-full rounded-2xl overflow-hidden bg-surface-secondary border border-border">
                    <Image
                      source={item.image}
                      style={{ width: "100%", height: "100%" }}
                      contentFit="cover"
                    />
                    <Pressable
                      onPress={() => handleAdd(item)}
                      className="absolute bottom-2.5 end-2.5 h-9 min-w-9 px-2 items-center justify-center rounded-full bg-surface border border-border active:opacity-80"
                      style={{
                        shadowColor: "#000000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.12,
                        shadowRadius: 4,
                      }}
                    >
                      {qty > 0 ? (
                        <Text
                          className="text-sm text-primary"
                          style={{ fontWeight: "800" }}
                        >
                          {qty}
                        </Text>
                      ) : (
                        <SymbolView
                          name="plus"
                          size={16}
                          weight="semibold"
                          tintColor={theme.colors.primary}
                        />
                      )}
                    </Pressable>
                  </View>

                  <View className="gap-1">
                    <Text
                      numberOfLines={1}
                      className="text-base text-foreground"
                      style={{ fontWeight: "700" }}
                    >
                      {t(item.nameKey)}
                    </Text>
                    <View className="flex-row items-center gap-2">
                      <View
                        className="rounded px-1.5 py-0.5"
                        style={{ backgroundColor: isDark ? LIME : "#EEFF70" }}
                      >
                        <Text
                          className="text-xs"
                          style={{ color: "#1E1E1E", fontWeight: "700" }}
                        >
                          {currency} {item.price.toFixed(2)}
                        </Text>
                      </View>
                      <Text className="text-xs text-text-tertiary line-through">
                        {currency} {item.originalPrice.toFixed(2)}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View
        className="absolute bottom-0 left-0 right-0 bg-surface border-t border-divider"
        style={{ paddingBottom: insets.bottom + 8 }}
      >
        {totalItems > 0 ? (
          <View className="px-4 pt-3 pb-1 gap-2.5">
            <View className="flex-row items-center gap-2">
              <View
                className="rounded px-1.5 py-0.5"
                style={{ backgroundColor: "#7016E8" }}
              >
                <Text
                  className="text-white"
                  style={{ fontSize: 10, lineHeight: 12, fontWeight: "800" }}
                >
                  {t("home.pro")}
                </Text>
              </View>
              <Text
                className="text-xs text-foreground"
                style={{ fontWeight: "600" }}
              >
                {t("product.freeDeliveryUnlocked")}
              </Text>
            </View>

            <Pressable
              onPress={() => router.push("/cart")}
              className="h-13 flex-row items-center justify-between rounded-full bg-primary px-4 active:opacity-90"
            >
              <View className="flex-row items-center gap-3">
                <View className="h-7 min-w-7 px-2 items-center justify-center rounded-full bg-black/20">
                  <Text
                    className="text-sm text-white"
                    style={{ fontWeight: "800" }}
                  >
                    {totalItems}
                  </Text>
                </View>
                <Text
                  className="text-base text-white"
                  style={{ fontWeight: "700" }}
                >
                  {t("product.viewCart")}
                </Text>
              </View>

              <Text
                className="text-base text-white"
                style={{ fontWeight: "700" }}
              >
                {currency} {totalPrice.toFixed(2)}
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View
              className="flex-row items-center justify-between px-4 py-2.5"
              style={{ backgroundColor: isDark ? "#2A211A" : "#EFE6DC" }}
            >
              <Text
                className="text-sm text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("store.flatOffer")}
              </Text>
              <Svg width={22} height={22} viewBox="0 0 36 36">
                <Polygon
                  points="18,32 4,14 10,6 26,6 32,14"
                  fill="#FF5A00"
                  stroke={MAROON}
                  strokeWidth={2}
                />
              </Svg>
            </View>

            <View className="px-4 pt-3 pb-1 gap-2">
              <View className="h-1.5 w-full rounded-full bg-surface-tertiary overflow-hidden">
                <View
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </View>

              <Text
                className="text-sm text-foreground"
                style={{ fontWeight: "600" }}
              >
                {remaining > 0
                  ? `${t("store.addMorePrefix")} ${currency} ${remaining.toFixed(2)} ${t("store.addMoreSuffix")}`
                  : t("store.unlockedSaving")}
              </Text>
            </View>
          </>
        )}
      </View>
    </View>
  );
}
