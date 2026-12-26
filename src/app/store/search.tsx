import { STORE_SEARCH_ITEMS } from "@/constants/store";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function StoreSearchScreen() {
  const insets = useSafeAreaInsets();
  const { name } = useLocalSearchParams<{ name?: string }>();
  const { isDark, theme } = useAppTheme();
  const { t, isRTL } = useLanguage();
  const { selectedCountry } = useCountry();
  const [query, setQuery] = useState("");

  const currency = selectedCountry?.currency ?? "QAR";
  const headerTitle =
    typeof name === "string" && name.trim().length > 0
      ? name
      : t("store.searchPlaceholder");

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return STORE_SEARCH_ITEMS;
    }
    return STORE_SEARCH_ITEMS.filter((item) => {
      const title = t(item.nameKey).toLowerCase();
      const desc = t(item.descKey).toLowerCase();
      return title.includes(trimmed) || desc.includes(trimmed);
    });
  }, [query, t]);

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle,
          headerStyle: { backgroundColor: theme.colors.surface },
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
                name={isRTL ? "chevron.right" : "arrow.left"}
                size={18}
                weight="semibold"
                tintColor={theme.colors.text}
              />
            </Pressable>
          ),
          headerSearchBarOptions: {
            placeholder: t("store.searchPlaceholder"),
            placement: "stacked",
            allowToolbarIntegration: false,
            autoFocus: true,
            hideWhenScrolling: false,
            textColor: theme.colors.text,
            hintTextColor: theme.colors.textTertiary,
            tintColor: theme.colors.primary,
            headerIconColor: theme.colors.textSecondary,
            onChangeText: (event) => {
              setQuery(event.nativeEvent.text);
            },
            onCancelButtonPress: () => {
              setQuery("");
            },
          },
        }}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: insets.bottom + 24,
        }}
        ItemSeparatorComponent={() => <View className="h-px bg-divider" />}
        ListEmptyComponent={() => (
          <View className="py-16 items-center justify-center">
            <Text className="text-base text-text-secondary">
              {t("store.noResults")}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/store/product/[id]",
                params: { id: item.id },
              })
            }
            className="flex-row items-center gap-4 py-4 active:opacity-80"
          >
            <View className="flex-1 gap-1.5">
              <Text
                className="text-base text-foreground"
                style={{ fontWeight: "700" }}
              >
                {t(item.nameKey)}
              </Text>
              <Text
                numberOfLines={2}
                className="text-sm text-text-secondary"
                style={{
                  lineHeight: 19,
                  writingDirection: isRTL ? "rtl" : "ltr",
                }}
              >
                {t(item.descKey)}
              </Text>
              <Text
                className="text-sm text-foreground pt-1"
                style={{ fontWeight: "700" }}
              >
                {currency} {item.price.toFixed(2)}
              </Text>
            </View>

            <View className="h-24 w-24 rounded-2xl overflow-hidden bg-surface-secondary border border-border">
              <Image
                source={item.image}
                style={{ width: "100%", height: "100%" }}
                contentFit="cover"
              />
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}
