import { OrderTrackerSheet } from "@/components/orders/OrderTrackerSheet";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useCart } from "@/hooks/useCart";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type OrderFilter = "all" | "food" | "groceries";
type OrderStatus = "cancelled" | "delivering" | "delivered";

interface OrderRecord {
  id: string;
  orderNumber: string;
  storeName: string;
  storeNameAr: string;
  logoText: string;
  logoColor: string;
  status: OrderStatus;
  category: "food" | "groceries";
  dateLabel: string;
  timeLabel: string;
  itemsCount: number;
  total: number;
  isPro?: boolean;
}

const MOCK_ORDERS: readonly OrderRecord[] = [
  {
    id: "papa-johns",
    orderNumber: "3809008792",
    storeName: "Papa John's",
    storeNameAr: "بابا جونز",
    logoText: "PJ",
    logoColor: "#C8102E",
    status: "cancelled",
    category: "food",
    dateLabel: "today",
    timeLabel: "8:01am",
    itemsCount: 1,
    total: 4,
    isPro: true,
  },
  {
    id: "100-coffee",
    orderNumber: "3809005297",
    storeName: "100 Coffee",
    storeNameAr: "100 كوفي",
    logoText: "100",
    logoColor: "#8A1538",
    status: "delivering",
    category: "food",
    dateLabel: "today",
    timeLabel: "7:53am",
    itemsCount: 1,
    total: 9.5,
    isPro: true,
  },
  {
    id: "qrcs",
    orderNumber: "3802575258",
    storeName: "Red Crescent Society",
    storeNameAr: "الهلال الأحمر",
    logoText: "RC",
    logoColor: "#DC2626",
    status: "delivered",
    category: "groceries",
    dateLabel: "Aug 04",
    timeLabel: "6:03am",
    itemsCount: 2,
    total: 10,
  },
];

export default function OrdersScreen() {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { language, t } = useLanguage();
  const { selectedCountry } = useCountry();
  const { activeOrder } = useCart();
  const [filter, setFilter] = useState<OrderFilter>("all");
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [trackedStore, setTrackedStore] = useState("CUP N GO COFFEE");

  const currency = selectedCountry?.currency ?? "QAR";

  const filteredOrders = useMemo(() => {
    if (filter === "all") {
      return MOCK_ORDERS;
    }
    return MOCK_ORDERS.filter((order) => order.category === filter);
  }, [filter]);

  const filters: { key: OrderFilter; label: string }[] = [
    { key: "all", label: t("orders.filterAll") },
    { key: "food", label: t("orders.filterFood") },
    { key: "groceries", label: t("orders.filterGroceries") },
  ];

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case "cancelled":
        return {
          bg: "#B91C1C",
          text: "#FFFFFF",
          label: t("orders.cancelled"),
        };
      case "delivering":
        return {
          bg: "#16A34A",
          text: "#FFFFFF",
          label: t("orders.delivering"),
        };
      case "delivered":
        return {
          bg: isDark ? "#2C2C2C" : "#F1F1F1",
          text: theme.colors.textSecondary,
          label: t("orders.delivered"),
        };
    }
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style={isDark ? "light" : "dark"} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-background"
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 110,
          paddingHorizontal: 16,
          gap: 16,
        }}
      >
        <View className="flex-row">
          <Text
            className="text-2xl text-foreground"
            style={{ fontWeight: "700" }}
          >
            {t("orders.title")}
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {filters.map((item) => {
            const active = filter === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setFilter(item.key)}
                className="rounded-full px-4 py-2 active:opacity-80"
                style={{
                  backgroundColor: active
                    ? theme.colors.text
                    : theme.colors.surface,
                  borderWidth: active ? 0 : 1,
                  borderColor: theme.colors.border,
                }}
              >
                <Text
                  className="text-sm"
                  style={{
                    color: active ? theme.colors.background : theme.colors.text,
                    fontWeight: active ? "700" : "500",
                  }}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View className="gap-4">
          {filteredOrders.map((order) => {
            const status = getStatusStyle(order.status);
            const storeName =
              language === "ar" ? order.storeNameAr : order.storeName;
            const dateText =
              order.dateLabel === "today" ? t("orders.today") : order.dateLabel;
            const itemWord =
              order.itemsCount === 1
                ? t("orders.itemSingular")
                : t("orders.itemPlural");

            return (
              <View
                key={order.id}
                className="rounded-2xl bg-surface border border-border p-4 gap-3.5"
              >
                <View className="flex-row items-center gap-2.5">
                  <View
                    className="rounded-md px-2 py-0.5"
                    style={{ backgroundColor: status.bg }}
                  >
                    <Text
                      className="text-xs"
                      style={{ color: status.text, fontWeight: "700" }}
                    >
                      {status.label}
                    </Text>
                  </View>
                  <Text className="text-xs text-text-secondary">
                    {dateText} {order.timeLabel}
                  </Text>
                </View>

                <View className="flex-row items-center gap-3">
                  <View className="h-14 w-14 rounded-xl border border-border bg-surface-secondary items-center justify-center">
                    <Text
                      style={{
                        color: order.logoColor,
                        fontSize: 15,
                        fontWeight: "900",
                      }}
                    >
                      {order.logoText}
                    </Text>
                  </View>

                  <View className="flex-1 gap-0.5">
                    <View className="flex-row items-center gap-1.5">
                      {order.isPro && (
                        <View
                          className="rounded px-1.5 py-0.5"
                          style={{ backgroundColor: "#7016E8" }}
                        >
                          <Text
                            className="text-white"
                            style={{
                              fontSize: 9,
                              lineHeight: 11,
                              fontWeight: "800",
                            }}
                          >
                            {t("home.pro")}
                          </Text>
                        </View>
                      )}
                      <Text
                        numberOfLines={1}
                        className="flex-1 text-base text-foreground"
                        style={{ fontWeight: "700" }}
                      >
                        {storeName}
                      </Text>
                    </View>
                    <Text className="text-xs text-text-secondary">
                      {t("orders.orderId")} {order.orderNumber}
                    </Text>
                  </View>

                  <View className="flex-row items-center gap-1">
                    <Text className="text-xs text-text-secondary">
                      {order.itemsCount} {itemWord}
                    </Text>
                    <SymbolView
                      name="chevron.down"
                      size={11}
                      tintColor={theme.colors.textSecondary}
                    />
                  </View>
                </View>

                <View className="flex-row items-center justify-between pt-1">
                  <View className="gap-0.5">
                    <Text
                      className="text-sm text-foreground"
                      style={{ fontWeight: "700" }}
                    >
                      {currency} {order.total.toFixed(2)}
                    </Text>
                    <Pressable className="active:opacity-70">
                      <Text
                        className="text-sm text-foreground underline"
                        style={{ fontWeight: "600" }}
                      >
                        {t("orders.viewDetails")}
                      </Text>
                    </Pressable>
                  </View>

                  {order.status === "delivering" ? (
                    <Pressable
                      onPress={() => {
                        setTrackedStore(storeName);
                        setTrackerOpen(true);
                      }}
                      className="rounded-full bg-primary px-5 py-2.5 active:opacity-90"
                    >
                      <Text
                        className="text-sm text-white"
                        style={{ fontWeight: "700" }}
                      >
                        {t("orders.trackOrder")}
                      </Text>
                    </Pressable>
                  ) : (
                    <Pressable
                      onPress={() =>
                        router.push({
                          pathname: "/store/[id]",
                          params: { id: order.id, name: order.storeName },
                        })
                      }
                      className="rounded-full border border-border-strong bg-surface px-5 py-2.5 active:bg-surface-secondary"
                    >
                      <Text
                        className="text-sm text-foreground"
                        style={{ fontWeight: "700" }}
                      >
                        {t("orders.orderAgain")}
                      </Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <OrderTrackerSheet
        isPresented={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        storeName={trackedStore}
        placedAt={activeOrder?.placedAt}
      />
    </View>
  );
}
