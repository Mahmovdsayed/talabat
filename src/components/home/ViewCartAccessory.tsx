import { useCart } from "@/hooks/useCart";
import { useCountry } from "@/hooks/useCountry";
import { useLanguage } from "@/hooks/useLanguage";
import { Pressable, Text, View } from "react-native";

interface ViewCartAccessoryProps {
  onPress?: () => void;
}

export function ViewCartAccessory({ onPress }: ViewCartAccessoryProps) {
  const { totalItems, totalPrice } = useCart();
  const { selectedCountry } = useCountry();
  const { t } = useLanguage();

  const currency = selectedCountry?.currency ?? "AED";

  return (
    <Pressable
      onPress={onPress}
      className="flex-1 flex-row items-center justify-between px-4 py-2 active:opacity-90"
    >
      <View className="flex-row items-center gap-2.5">
        <View className="h-6 min-w-6 px-1.5 items-center justify-center rounded-full bg-primary">
          <Text
            className="text-xs text-white"
            style={{ fontWeight: "800" }}
          >
            {totalItems}
          </Text>
        </View>
        <Text
          className="text-sm text-foreground"
          style={{ fontWeight: "700" }}
        >
          {t("product.viewCart")}
        </Text>
      </View>

      <Text
        className="text-sm text-primary"
        style={{ fontWeight: "800" }}
      >
        {currency} {totalPrice.toFixed(2)}
      </Text>
    </Pressable>
  );
}
