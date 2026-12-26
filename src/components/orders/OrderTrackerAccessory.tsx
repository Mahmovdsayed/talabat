import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

interface OrderTrackerAccessoryProps {
  storeName: string;
  onPress: () => void;
}

export function OrderTrackerAccessory({
  storeName,
  onPress,
}: OrderTrackerAccessoryProps) {
  const { theme } = useAppTheme();
  const { t, isRTL } = useLanguage();

  return (
    <Pressable
      onPress={onPress}
      className="flex-1 flex-row items-center justify-between px-4 py-2 active:opacity-90"
    >
      <View className="flex-row items-center gap-2.5 flex-1">
        <View
          className="h-7 w-7 rounded-full items-center justify-center"
          style={{ backgroundColor: theme.colors.primary }}
        >
          <SymbolView name="bicycle" size={14} tintColor="#FFFFFF" />
        </View>

        <View className="flex-1">
          <Text
            numberOfLines={1}
            className="text-xs text-foreground"
            style={{ fontWeight: "700" }}
          >
            {t("tracking.arrivesIn")}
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

      <View className="flex-row items-center gap-1.5">
        <View
          className="rounded-md px-2 py-0.5"
          style={{ backgroundColor: "#16A34A" }}
        >
          <Text className="text-xs text-white" style={{ fontWeight: "700" }}>
            {t("tracking.onTime")}
          </Text>
        </View>
        <SymbolView
          name={isRTL ? "chevron.left" : "chevron.right"}
          size={13}
          weight="semibold"
          tintColor={theme.colors.primary}
        />
      </View>
    </Pressable>
  );
}
