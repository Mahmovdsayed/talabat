import { CategoryIcon } from "@/components/home/CategoryIcon";
import { DealCard } from "@/components/home/DealCard";
import { HomeSkeleton } from "@/components/skeletons/HomeSkeleton";
import {
  HOME_CATEGORIES,
  HOME_DEALS_ROW_1,
  HOME_DEALS_ROW_2,
  LOVED_SUPERMARKETS,
  NEW_FINDS_ROW_1,
  NEW_FINDS_ROW_2,
  type HomeCategory,
  type HomeCategoryId,
  type HomeDeal,
  type SupermarketBrand,
} from "@/constants/home";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useAuth } from "@/hooks/useAuth";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useCallback, useEffect, useState } from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Polygon, Rect } from "react-native-svg";

const PURPLE = "#7016E8";
const PURPLE_DARK = "#5A12BC";
const MAROON = "#3D0A14";
const LIME = "#D4FF2B";

const CATEGORY_LABEL_KEYS: Record<
  HomeCategoryId,
  | "home.catFood"
  | "home.catMart"
  | "home.catGroceries"
  | "home.catPharmacies"
  | "home.catStores"
  | "home.catFlowers"
  | "home.catElectronics"
  | "home.catMore"
> = {
  food: "home.catFood",
  mart: "home.catMart",
  groceries: "home.catGroceries",
  pharmacies: "home.catPharmacies",
  stores: "home.catStores",
  flowers: "home.catFlowers",
  electronics: "home.catElectronics",
  more: "home.catMore",
};

function BrandCard({ brand }: { brand: SupermarketBrand }) {
  const { isDark } = useAppTheme();
  const { t } = useLanguage();

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/store/[id]",
          params: { id: brand.id, name: brand.name },
        })
      }
      className="w-64 flex-row items-center gap-3 rounded-2xl bg-surface border border-border overflow-hidden active:opacity-90"
      style={{
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.25 : 0.05,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      <View
        className="h-20 w-20 items-center justify-center p-2"
        style={{ backgroundColor: brand.bgColor }}
      >
        <Text
          numberOfLines={2}
          className="text-center"
          style={{
            color: brand.textColor,
            fontSize: 12,
            lineHeight: 14,
            fontWeight: "900",
          }}
        >
          {brand.shortName}
        </Text>
      </View>

      <View className="flex-1 pe-3 gap-0.5">
        {brand.taglineKey && (
          <Text
            className="text-xs text-success"
            style={{ fontWeight: "600" }}
          >
            {t(brand.taglineKey)}
          </Text>
        )}
        <View className="flex-row items-center gap-1.5">
          <View
            className="rounded px-1.5 py-0.5"
            style={{ backgroundColor: PURPLE }}
          >
            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 9,
                lineHeight: 11,
                fontWeight: "800",
              }}
            >
              {t("home.pro")}
            </Text>
          </View>
          <Text
            numberOfLines={1}
            className="flex-1 text-base text-foreground"
            style={{ fontWeight: "700" }}
          >
            {brand.name}
          </Text>
        </View>
        {brand.deliveryTime && (
          <Text className="text-xs text-text-secondary">
            {brand.deliveryTime} {t("home.mins")}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

function CategoryRow({
  categories,
  featured = false,
}: {
  categories: readonly HomeCategory[];
  featured?: boolean;
}) {
  const { isDark } = useAppTheme();
  const { t } = useLanguage();

  return (
    <View className="flex-row gap-2.5">
      {categories.map((category) => (
        <Pressable
          key={category.id}
          onPress={() =>
            router.push({
              pathname: "/store/[id]",
              params: {
                id: category.id,
                name: t(CATEGORY_LABEL_KEYS[category.id]),
              },
            })
          }
          className="flex-1 items-center gap-1.5 active:opacity-80"
        >
          <View
            className={
              featured
                ? "relative w-full h-20 items-center justify-center rounded-2xl bg-surface border border-border"
                : "w-full h-20 items-center justify-center rounded-2xl bg-surface border border-border"
            }
            style={{
              shadowColor: "#000000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: isDark ? 0.2 : 0.04,
              shadowRadius: 4,
            }}
          >
            {featured && category.badge && (
              <View
                className="absolute -top-2.5 rounded-full px-2 py-0.5 z-10"
                style={{ backgroundColor: isDark ? LIME : "#1E1E1E" }}
              >
                <Text
                  style={{
                    color: isDark ? "#141414" : "#FFFFFF",
                    fontSize: 9,
                    lineHeight: 11,
                    fontWeight: "700",
                  }}
                >
                  {category.badge === "upTo60"
                    ? t("home.upTo60")
                    : t("home.fastest")}
                </Text>
              </View>
            )}
            <CategoryIcon id={category.id} />
          </View>
          <Text
            numberOfLines={1}
            className="text-xs text-foreground text-center"
            style={{ fontWeight: "600" }}
          >
            {t(CATEGORY_LABEL_KEYS[category.id])}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function DealRows({ rows }: { rows: readonly (readonly HomeDeal[])[] }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16 }}
    >
      <View className="gap-3">
        {rows.map((row) => (
          <View key={row[0]?.id ?? "empty-row"} className="flex-row gap-3">
            {row.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 550);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 bg-background">
        <StatusBar style={isDark ? "light" : "dark"} />
        <HomeSkeleton />
      </View>
    );
  }

  const locationLabel =
    user.location?.label ??
    (selectedCountry ? t(`cities.${selectedCountry.code}`) : "");

  const topCategories = HOME_CATEGORIES.slice(0, 4);
  const bottomCategories = HOME_CATEGORIES.slice(4, 8);
  const headerBg = isDark ? PURPLE_DARK : PURPLE;
  const dealsBg = isDark ? "#201936" : "#EFEAFF";
  const newFindsBg = isDark ? "#261E18" : "#FAF3EA";
  const bigBrandRow1 = [LOVED_SUPERMARKETS[0], LOVED_SUPERMARKETS[2]];
  const bigBrandRow2 = [LOVED_SUPERMARKETS[3], LOVED_SUPERMARKETS[4]];

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingBottom: insets.bottom + 116 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#FFFFFF"
            progressBackgroundColor={headerBg}
          />
        }
      >
        <View style={{ backgroundColor: headerBg, paddingTop: insets.top + 8 }}>
          <View className="px-5 gap-3.5 pb-5">
            <View className="flex-row items-center justify-between">
              <Pressable className="flex-row items-center gap-1.5 active:opacity-80">
                <Text
                  className="text-md text-white/90"
                  style={{ fontWeight: "500" }}
                >
                  {t("home.deliverTo")}
                </Text>
                <Text
                  className="text-md text-white"
                  style={{ fontWeight: "700" }}
                >
                  {locationLabel}
                </Text>
                <SymbolView
                  name="chevron.down"
                  size={12}
                  weight="bold"
                  tintColor="#FFFFFF"
                />
              </Pressable>

              <Pressable
                onPress={() => router.push("/cart")}
                hitSlop={8}
                className="h-9 w-9 items-center justify-center rounded-full bg-white/15 active:opacity-80"
              >
                <SymbolView name="bag" size={17} tintColor="#FFFFFF" />
              </Pressable>
            </View>

            <Pressable
              onPress={() => router.push("/store/search")}
              className="h-12 flex-row items-center gap-2.5 rounded-full bg-surface px-4 active:opacity-95"
              style={{
                shadowColor: "#000000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 3,
              }}
            >
              <SymbolView
                name="magnifyingglass"
                size={17}
                weight="medium"
                tintColor={theme.colors.textSecondary}
              />
              <Text
                className="text-base text-text-secondary"
                style={{ fontWeight: "500" }}
              >
                {t("home.searchPlaceholder")}
              </Text>
            </Pressable>

            <View className="items-center pt-1 pb-1">
              <View className="flex-row items-center">
                <View
                  className="bg-surface px-2.5 py-1 rounded-md"
                  style={{ transform: [{ rotate: "-3deg" }] }}
                >
                  <Text
                    style={{
                      color: PURPLE,
                      fontSize: 18,
                      lineHeight: 20,
                      fontWeight: "900",
                    }}
                  >
                    {t("home.pro")}
                  </Text>
                </View>

                <View
                  className="mx-1 h-8 w-8 items-center justify-center rounded-lg border-2 border-white"
                  style={{
                    backgroundColor: "#8E3BFF",
                    transform: [{ rotate: "8deg" }],
                  }}
                >
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontSize: 14,
                      fontWeight: "900",
                    }}
                  >
                    %
                  </Text>
                </View>

                <View
                  className="px-2.5 py-1 rounded-md"
                  style={{
                    backgroundColor: "#FF5A00",
                    transform: [{ rotate: "-2deg" }],
                  }}
                >
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontSize: 16,
                      lineHeight: 20,
                      fontWeight: "900",
                    }}
                  >
                    {t("home.thursday")}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <Svg
            width="100%"
            height={18}
            viewBox="0 0 390 18"
            preserveAspectRatio="none"
          >
            <Path
              d="M0,6 Q48,0 98,8 T196,6 T294,10 T390,4 L390,18 L0,18 Z"
              fill={theme.colors.background}
            />
          </Svg>
        </View>

        <View className="px-4 pt-4 gap-4">
          <CategoryRow categories={topCategories} featured />
          <CategoryRow categories={bottomCategories} />
        </View>

        <View className="mt-6 py-5 gap-4" style={{ backgroundColor: dealsBg }}>
          <View className="flex-row items-center justify-between px-4">
            <View className="flex-row items-center gap-3 flex-1">
              <View
                className="h-12 w-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: PURPLE }}
              >
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 10,
                    lineHeight: 11,
                    fontWeight: "900",
                  }}
                >
                  {t("home.pro")}
                </Text>
                <Text
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: 8,
                    lineHeight: 10,
                    fontWeight: "700",
                  }}
                >
                  {t("home.thursday")}
                </Text>
              </View>

              <View className="flex-1 gap-0.5">
                <View className="flex-row">
                  <Text
                    className="text-lg text-primary"
                    style={{ fontWeight: "900" }}
                  >
                    {t("home.dealsTitle")}
                  </Text>
                </View>
                <View className="flex-row flex-wrap items-center">
                  <View className="border-b-2 border-primary">
                    <Text
                      className="text-xs text-foreground"
                      style={{ fontWeight: "700" }}
                    >
                      {t("home.dealsSubtitlePrefix")}
                    </Text>
                  </View>
                  <Text className="text-xs text-text-secondary">
                    {t("home.dealsSubtitleSuffix")}
                  </Text>
                </View>
              </View>
            </View>

            <Pressable
              onPress={() => router.push("/store/search")}
              className="h-10 w-10 items-center justify-center rounded-full bg-surface border border-border active:opacity-80"
            >
              <SymbolView
                name={isRTL ? "arrow.left" : "arrow.right"}
                size={16}
                weight="semibold"
                tintColor={theme.colors.text}
              />
            </Pressable>
          </View>

          <DealRows rows={[HOME_DEALS_ROW_1, HOME_DEALS_ROW_2]} />
        </View>

        <View className="px-4 pt-6 gap-3.5">
          <View className="flex-row">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "800" }}
            >
              {t("home.getMostTitle")}
            </Text>
          </View>

          <Pressable
            className="h-44 rounded-3xl overflow-hidden justify-between p-4 relative active:opacity-95"
            style={{ backgroundColor: isDark ? "#231B3E" : "#E6E1FF" }}
          >
            <View className="flex-row items-center gap-1.5 z-10">
              <View className="bg-primary px-2 py-0.5 rounded">
                <Text
                  className="text-xs text-white"
                  style={{ fontWeight: "900" }}
                >
                  talabat
                </Text>
              </View>
              <View
                className="px-2 py-0.5 rounded"
                style={{ backgroundColor: PURPLE }}
              >
                <Text
                  className="text-xs text-white"
                  style={{ fontWeight: "900" }}
                >
                  {t("home.pro")}
                </Text>
              </View>
            </View>

            <View className="z-10 gap-1">
              <Text
                style={{
                  color: isDark ? "#FFFFFF" : MAROON,
                  fontSize: 22,
                  lineHeight: 26,
                  fontWeight: "900",
                }}
              >
                {t("home.stillPaying")}
              </Text>
              <View className="flex-row">
                <View className="px-1.5 rounded" style={{ backgroundColor: LIME }}>
                  <Text
                    style={{
                      color: PURPLE,
                      fontSize: 22,
                      lineHeight: 26,
                      fontWeight: "900",
                    }}
                  >
                    {t("home.deliveryFees")}
                  </Text>
                </View>
              </View>
              <View className="flex-row">
                <View className="px-1.5 rounded" style={{ backgroundColor: LIME }}>
                  <Text
                    style={{
                      color: PURPLE,
                      fontSize: 22,
                      lineHeight: 26,
                      fontWeight: "900",
                    }}
                  >
                    {t("home.feesWord")}
                  </Text>
                </View>
              </View>
            </View>

            <View className="absolute bottom-0 right-0 left-0">
              <Svg
                width="100%"
                height={76}
                viewBox="0 0 360 76"
                preserveAspectRatio="none"
              >
                <Path d="M40,76 Q220,30 360,10 L360,76 Z" fill={PURPLE} />
              </Svg>
            </View>

            <View className="absolute right-6 bottom-6 z-10">
              <Svg width={84} height={74} viewBox="0 0 84 74">
                <Circle cx={24} cy={58} r={10} fill={MAROON} />
                <Circle cx={62} cy={58} r={10} fill={MAROON} />
                <Path
                  d="M24 58l10-22h20l8 22M46 36V22h14"
                  stroke="#FF5A00"
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Rect
                  x={14}
                  y={14}
                  width={28}
                  height={24}
                  rx={4}
                  fill="#FF5A00"
                />
              </Svg>
            </View>
          </Pressable>

          <View className="flex-row gap-3">
            <Pressable
              onPress={() => router.push("/store/search")}
              className="flex-1 h-40 rounded-2xl p-3.5 justify-between items-center overflow-hidden active:opacity-90"
              style={{ backgroundColor: isDark ? "#332219" : "#FFF0E8" }}
            >
              <SymbolView
                name="flame.fill"
                size={32}
                tintColor={theme.colors.primary}
              />
              <View
                className="px-3 py-1.5 rounded"
                style={{
                  backgroundColor: MAROON,
                  transform: [{ rotate: "-4deg" }],
                }}
              >
                <Text
                  className="text-center"
                  style={{
                    color: LIME,
                    fontSize: 13,
                    lineHeight: 16,
                    fontWeight: "900",
                  }}
                >
                  {t("home.hotDealsRange")} {t("home.off")}
                </Text>
              </View>
              <Text
                className="text-base text-primary"
                style={{ fontWeight: "800" }}
              >
                {t("home.hotDeals")}
              </Text>
            </Pressable>

            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/store/[id]",
                  params: { id: "talabat-mart", name: "talabat mart" },
                })
              }
              className="flex-1 h-40 rounded-2xl overflow-hidden justify-between p-3 active:opacity-90"
              style={{ backgroundColor: isDark ? "#2A241E" : "#FAF6F1" }}
            >
              <View className="flex-row items-center gap-1 z-10">
                <View className="bg-primary px-1.5 py-0.5 rounded">
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontSize: 9,
                      lineHeight: 11,
                      fontWeight: "900",
                    }}
                  >
                    talabat
                  </Text>
                </View>
                <Text
                  className="text-xs text-foreground"
                  style={{ fontWeight: "700" }}
                >
                  mart
                </Text>
              </View>

              <Image
                source={require("../../../assets/images/festive-treats.jpg")}
                style={{
                  width: "100%",
                  height: 70,
                  borderRadius: 10,
                }}
                contentFit="cover"
                transition={200}
              />

              <Text
                numberOfLines={2}
                className="text-xs text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("home.festiveTreats")}
              </Text>
            </Pressable>
          </View>
        </View>

        <View className="pt-6 gap-3">
          <View className="flex-row px-4">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "800" }}
            >
              {t("home.lovedSupermarkets")}
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
          >
            {LOVED_SUPERMARKETS.map((brand) => (
              <Pressable
                key={brand.id}
                onPress={() =>
                  router.push({
                    pathname: "/store/[id]",
                    params: { id: brand.id, name: brand.name },
                  })
                }
                className="h-20 w-20 items-center justify-center rounded-2xl border border-border p-2 active:opacity-85"
                style={{ backgroundColor: brand.bgColor }}
              >
                <Text
                  numberOfLines={2}
                  className="text-center"
                  style={{
                    color: brand.textColor,
                    fontSize: 11,
                    lineHeight: 13,
                    fontWeight: "900",
                  }}
                >
                  {brand.shortName}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <View className="pt-6 gap-3">
          <View className="flex-row px-4">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "800" }}
            >
              {t("home.bigBrandsTitle")}
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            <View className="gap-3">
              <View className="flex-row gap-3">
                {bigBrandRow1.map((brand) => (
                  <BrandCard key={brand.id} brand={brand} />
                ))}
              </View>
              <View className="flex-row gap-3">
                {bigBrandRow2.map((brand) => (
                  <BrandCard key={brand.id} brand={brand} />
                ))}
              </View>
            </View>
          </ScrollView>
        </View>

        <View
          className="mt-6 py-5 gap-4"
          style={{ backgroundColor: newFindsBg }}
        >
          <View className="flex-row items-center justify-between px-4">
            <View className="flex-row items-center gap-3 flex-1">
              <Svg width={36} height={36} viewBox="0 0 36 36">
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

              <View className="flex-1 gap-0.5">
                <View className="flex-row items-center gap-1.5 flex-wrap">
                  <Text
                    className="text-lg text-primary"
                    style={{ fontWeight: "900" }}
                  >
                    {t("home.newFinds")}
                  </Text>
                  <Text
                    className="text-lg text-foreground"
                    style={{ fontWeight: "800" }}
                  >
                    {t("home.upTo30")}
                  </Text>
                  <View
                    className="px-2 py-0.5 rounded"
                    style={{ backgroundColor: MAROON }}
                  >
                    <Text
                      style={{
                        color: LIME,
                        fontSize: 13,
                        fontWeight: "900",
                      }}
                    >
                      {t("home.discount30")}
                    </Text>
                  </View>
                </View>
                <Text className="text-xs text-text-secondary">
                  {t("home.discoverMore")}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.push("/store/search")}
              className="h-10 w-10 items-center justify-center rounded-full bg-surface border border-border active:opacity-80"
            >
              <SymbolView
                name={isRTL ? "arrow.left" : "arrow.right"}
                size={16}
                weight="semibold"
                tintColor={theme.colors.text}
              />
            </Pressable>
          </View>

          <DealRows rows={[NEW_FINDS_ROW_1, NEW_FINDS_ROW_2]} />
        </View>

        <View className="px-4 pt-6 gap-3">
          <View className="flex-row">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "800" }}
            >
              {t("home.redeemTitle")}
            </Text>
          </View>

          <View className="flex-row gap-3">
            <Pressable className="flex-1 flex-row items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-4 active:opacity-85">
              <View
                className="h-9 w-9 items-center justify-center rounded-full"
                style={{ backgroundColor: MAROON }}
              >
                <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
                  <Text
                    style={{
                      color: "#FFFFFF",
                      fontSize: 12,
                      fontWeight: "900",
                    }}
                  >
                    t
                  </Text>
                </View>
              </View>
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("home.rewards")}
              </Text>
            </Pressable>

            <Pressable className="flex-1 flex-row items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-4 active:opacity-85">
              <View className="h-8 w-11 items-center justify-center rounded-md bg-primary">
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 14,
                    fontWeight: "900",
                  }}
                >
                  t
                </Text>
              </View>
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("home.vouchers")}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
