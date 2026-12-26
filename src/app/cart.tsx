import { NativeButton } from "@/components/native/NativeButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image, type ImageProps } from "expo-image";
import { Stack, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface UpsellItem {
  id: string;
  nameKey:
    | "cart.upsellWater"
    | "cart.upsellVanilla"
    | "cart.upsellBlueberry"
    | "cart.upsellChoco";
  price: number;
  image: ImageProps["source"];
}

const UPSELL_ITEMS: readonly UpsellItem[] = [
  {
    id: "upsell-water",
    nameKey: "cart.upsellWater",
    price: 6,
    image: require("../../assets/images/product-iced-latte.jpg"),
  },
  {
    id: "upsell-vanilla",
    nameKey: "cart.upsellVanilla",
    price: 8,
    image: require("../../assets/images/product-lemon-cake.jpg"),
  },
  {
    id: "upsell-blueberry",
    nameKey: "cart.upsellBlueberry",
    price: 8,
    image: require("../../assets/images/product-choco-combo.jpg"),
  },
  {
    id: "upsell-choco",
    nameKey: "cart.upsellChoco",
    price: 10,
    image: require("../../assets/images/festive-treats.jpg"),
  },
];

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const { items, totalPrice, addItem, updateQuantity } = useCart();

  const [cutleryEnabled, setCutleryEnabled] = useState(false);

  const currency = selectedCountry?.currency ?? "QAR";
  const storeName = items[0]?.storeName ?? "CUP N GO COFFEE";

  const handleCheckout = () => {
    router.push("/checkout");
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack.Screen options={{ headerShown: false }} />

      <View
        className="flex-row items-center gap-3 px-4 pb-3 bg-surface border-b border-divider"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full border border-border bg-surface active:opacity-80"
        >
          <SymbolView
            name={isRTL ? "chevron.right" : "arrow.left"}
            size={18}
            weight="semibold"
            tintColor={theme.colors.text}
          />
        </Pressable>

        <View className="flex-1">
          <View className="flex-row">
            <Text
              className="text-lg text-foreground"
              style={{ fontWeight: "700" }}
            >
              {t("cart.title")}
            </Text>
          </View>
          <View className="flex-row">
            <Text
              numberOfLines={1}
              className="text-xs text-text-secondary"
              style={{ fontWeight: "500" }}
            >
              {storeName}
            </Text>
          </View>
        </View>
      </View>

      {items.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8 gap-3">
          <SymbolView
            name="bag"
            size={48}
            tintColor={theme.colors.textTertiary}
          />
          <Text
            className="text-lg text-foreground text-center"
            style={{ fontWeight: "700" }}
          >
            {t("cart.emptyTitle")}
          </Text>
          <Text className="text-sm text-text-secondary text-center">
            {t("cart.emptySubtitle")}
          </Text>
          <View className="w-full pt-3">
            <NativeButton
              label={t("cart.addItems")}
              onPress={() => router.back()}
            />
          </View>
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1 bg-background"
            contentContainerStyle={{ paddingBottom: insets.bottom + 110 }}
          >
            <View className="px-4 py-4 gap-5">
              {items.map((item, index) => (
                <View
                  key={item.id}
                  className={`flex-row items-start justify-between gap-4 ${
                    index < items.length - 1 ? "pb-5 border-b border-divider" : ""
                  }`}
                >
                  <View className="flex-1 justify-between min-h-26">
                    <View className="gap-1">
                      <Text
                        className="text-base text-foreground"
                        style={{ fontWeight: "700" }}
                      >
                        {item.name}
                      </Text>
                      <Text
                        className="text-xs text-text-secondary"
                        style={{ writingDirection: isRTL ? "rtl" : "ltr" }}
                      >
                        {t("cart.defaultNote")}
                      </Text>
                      <Pressable
                        onPress={() =>
                          router.push({
                            pathname: "/store/product/[id]",
                            params: { id: item.id },
                          })
                        }
                        className="flex-row items-center gap-1 self-start pt-1 active:opacity-70"
                      >
                        <SymbolView
                          name="pencil"
                          size={12}
                          tintColor={theme.colors.primary}
                        />
                        <Text
                          className="text-xs text-primary underline"
                          style={{ fontWeight: "600" }}
                        >
                          {t("cart.edit")}
                        </Text>
                      </Pressable>
                    </View>

                    <Text
                      className="text-base text-foreground pt-3"
                      style={{ fontWeight: "700" }}
                    >
                      {currency} {(item.price * item.quantity).toFixed(2)}
                    </Text>
                  </View>

                  <View className="relative h-28 w-28 rounded-2xl overflow-hidden bg-surface-secondary border border-border">
                    {item.image && (
                      <Image
                        source={item.image}
                        style={{ width: "100%", height: "100%" }}
                        contentFit="cover"
                      />
                    )}
                    <View
                      className="absolute bottom-1.5 start-1.5 end-1.5 h-8 flex-row items-center justify-between rounded-full bg-surface border border-border px-2"
                      style={{
                        shadowColor: "#000000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.12,
                        shadowRadius: 4,
                      }}
                    >
                      <Pressable
                        onPress={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        hitSlop={6}
                        className="active:opacity-60"
                      >
                        <SymbolView
                          name={item.quantity === 1 ? "trash" : "minus"}
                          size={13}
                          tintColor={theme.colors.primary}
                        />
                      </Pressable>
                      <Text
                        className="text-xs text-foreground"
                        style={{ fontWeight: "700" }}
                      >
                        {item.quantity}
                      </Text>
                      <Pressable
                        onPress={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        hitSlop={6}
                        className="active:opacity-60"
                      >
                        <SymbolView
                          name="plus"
                          size={13}
                          weight="semibold"
                          tintColor={theme.colors.primary}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
              ))}
            </View>

            <View className="py-5 gap-3 bg-background-secondary">
              <View className="flex-row px-4">
                <Text
                  className="text-lg text-foreground"
                  style={{ fontWeight: "800" }}
                >
                  {t("cart.youMightLike")}
                </Text>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
              >
                {UPSELL_ITEMS.map((upsell) => (
                  <View key={upsell.id} className="w-28 gap-1.5">
                    <View className="relative h-28 w-28 rounded-2xl overflow-hidden bg-surface border border-border">
                      <Image
                        source={upsell.image}
                        style={{ width: "100%", height: "100%" }}
                        contentFit="cover"
                      />
                      <Pressable
                        onPress={() =>
                          addItem({
                            id: upsell.id,
                            name: t(upsell.nameKey),
                            price: upsell.price,
                            image: upsell.image,
                            storeName,
                          })
                        }
                        className="absolute bottom-2 end-2 h-8 w-8 items-center justify-center rounded-full bg-surface border border-border active:opacity-80"
                        style={{
                          shadowColor: "#000000",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.12,
                          shadowRadius: 4,
                        }}
                      >
                        <SymbolView
                          name="plus"
                          size={14}
                          weight="semibold"
                          tintColor={theme.colors.primary}
                        />
                      </Pressable>
                    </View>
                    <Text
                      numberOfLines={2}
                      className="text-xs text-foreground"
                      style={{ fontWeight: "600", lineHeight: 16 }}
                    >
                      {t(upsell.nameKey)}
                    </Text>
                    <Text
                      className="text-xs text-foreground"
                      style={{ fontWeight: "700" }}
                    >
                      {currency} {upsell.price.toFixed(2)}
                    </Text>
                  </View>
                ))}
              </ScrollView>
            </View>

            <View className="px-4 pt-5 gap-3">
              <View className="flex-row">
                <Text
                  className="text-lg text-foreground"
                  style={{ fontWeight: "800" }}
                >
                  {t("cart.specialRequest")}
                </Text>
              </View>

              <View className="flex-row items-center justify-between gap-3 py-2">
                <View className="flex-row items-start gap-3 flex-1">
                  <SymbolView
                    name="fork.knife"
                    size={18}
                    tintColor={theme.colors.text}
                  />
                  <View className="flex-1 gap-0.5">
                    <Text
                      className="text-base text-foreground"
                      style={{ fontWeight: "600" }}
                    >
                      {t("cart.cutlery")}
                    </Text>
                    <Text
                      className="text-xs text-text-secondary"
                      style={{
                        lineHeight: 17,
                        writingDirection: isRTL ? "rtl" : "ltr",
                      }}
                    >
                      {t("cart.cutleryNote")}
                    </Text>
                  </View>
                </View>

                <Switch
                  value={cutleryEnabled}
                  onValueChange={setCutleryEnabled}
                  trackColor={{
                    false: theme.colors.borderStrong,
                    true: theme.colors.primary,
                  }}
                />
              </View>
            </View>
          </ScrollView>

          <View
            className="absolute bottom-0 left-0 right-0 flex-row items-center gap-3 bg-surface border-t border-divider px-4 pt-3"
            style={{ paddingBottom: insets.bottom + 10 }}
          >
            <Pressable
              onPress={() => router.back()}
              className="flex-1 h-12 items-center justify-center rounded-full border border-border-strong bg-surface active:bg-surface-secondary"
            >
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t("cart.addItems")}
              </Text>
            </Pressable>

            <View className="flex-1">
              <NativeButton
                label={`${t("cart.checkout")} ${currency} ${totalPrice.toFixed(0)}`}
                onPress={handleCheckout}
              />
            </View>
          </View>
        </>
      )}
    </View>
  );
}
