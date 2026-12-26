import type { HomeDeal } from "@/constants/home";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { Image } from "expo-image";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

interface DealCardProps {
  deal: HomeDeal;
}

export function DealCard({ deal }: DealCardProps) {
  const { isDark } = useAppTheme();
  const { language, t } = useLanguage();
  const title = language === "ar" ? deal.nameAr : deal.name;
  const badgeBg = deal.badgeBg ?? "#7016E8";
  const badgeTextColor = deal.badgeTextColor ?? "#FFFFFF";

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/store/[id]",
          params: { id: deal.id, name: title },
        })
      }
      className="w-70 flex-row items-center rounded-2xl bg-surface border border-border overflow-hidden active:opacity-90"
      style={{
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.25 : 0.05,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      <View className="h-24 w-24 relative bg-surface-secondary">
        <Image
          source={deal.image}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
          transition={200}
        />
        <View
          className="absolute bottom-1.5 start-1.5 rounded-md px-1.5 py-0.5"
          style={{ backgroundColor: badgeBg }}
        >
          <Text
            style={{
              color: badgeTextColor,
              fontSize: 10,
              lineHeight: 13,
              fontWeight: "800",
            }}
          >
            {deal.discount} {t("home.off")}
          </Text>
        </View>
      </View>

      <View className="flex-1 px-3 py-2.5 gap-1">
        <View className="flex-row items-center gap-1.5">
          <View
            className="rounded px-1.5 py-0.5"
            style={{ backgroundColor: "#7016E8" }}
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
            {title}
          </Text>
        </View>

        <View className="flex-row items-center gap-1">
          <SymbolView name="star.fill" size={12} tintColor="#F5A623" />
          <Text
            className="text-sm text-foreground"
            style={{ fontWeight: "600" }}
          >
            {deal.rating}
          </Text>
        </View>

        <Text
          numberOfLines={1}
          className="text-xs text-text-secondary"
          style={{ fontWeight: "500" }}
        >
          {deal.timeRange} {t("home.mins")} {t("home.freeDelivery")}
        </Text>
      </View>
    </Pressable>
  );
}
