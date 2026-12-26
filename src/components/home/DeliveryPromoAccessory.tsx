import { NativeBottomSheet } from "@/components/native/NativeBottomSheet";
import { NativeButton } from "@/components/native/NativeButton";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Path, Polygon, Rect } from "react-native-svg";

const MAROON = "#3D0A14";
const LIME = "#D4FF2B";
const ORANGE = "#FF5A00";

function SparkleStar({ color, size }: { color: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 1l2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8z" />
    </Svg>
  );
}

function LockGlyph({
  shackleColor,
  bodyColor,
  keyholeColor,
}: {
  shackleColor: string;
  bodyColor: string;
  keyholeColor: string;
}) {
  return (
    <Svg width={32} height={38} viewBox="0 0 36 42" fill="none">
      <Path
        d="M10 18v-5a8 8 0 0 1 16 0v5"
        stroke={shackleColor}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Rect x={4} y={17} width={28} height={22} rx={5} fill={bodyColor} />
      <Circle cx={18} cy={26} r={2.5} fill={keyholeColor} />
      <Rect x={16.5} y={27} width={3} height={5} rx={1.5} fill={keyholeColor} />
    </Svg>
  );
}

interface DeliveryPromoAccessoryProps {
  onPress: () => void;
}

export function DeliveryPromoAccessory({
  onPress,
}: DeliveryPromoAccessoryProps) {
  const { isDark, theme } = useAppTheme();
  const { t } = useLanguage();

  return (
    <Pressable
      onPress={onPress}
      className="flex-1 flex-row items-center justify-between px-4 py-2 active:opacity-90"
    >
      <View className="flex-row items-center gap-2.5 flex-1">
        <Svg width={24} height={22} viewBox="0 0 32 26" fill="none">
          <Circle cx={8} cy={20} r={4} fill={ORANGE} />
          <Circle cx={24} cy={20} r={4} fill={ORANGE} />
          <Path
            d="M8 20l4-9h10l2 9M14 11V7h5"
            stroke={isDark ? "#FFFFFF" : MAROON}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Rect x={4} y={6} width={7} height={6} rx={1.5} fill={ORANGE} />
        </Svg>

        <View
          className="rounded-md px-2 py-0.5"
          style={{ backgroundColor: isDark ? LIME : MAROON }}
        >
          <Text
            className="text-xs"
            style={{
              color: isDark ? "#141414" : "#FFFFFF",
              fontWeight: "800",
            }}
          >
            {t("home.bannerHighlight")}
          </Text>
        </View>

        <Text
          numberOfLines={1}
          className="flex-1 text-sm"
          style={{ color: theme.colors.text, fontWeight: "600" }}
        >
          {t("home.bannerText")}
        </Text>
      </View>

      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
        <Path
          d="M18 15l-6-6-6 6"
          stroke={theme.colors.primary}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </Pressable>
  );
}

interface FreeDeliveriesSheetProps {
  isPresented: boolean;
  onClose: () => void;
}

export function FreeDeliveriesSheet({
  isPresented,
  onClose,
}: FreeDeliveriesSheetProps) {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t } = useLanguage();

  const frontCardBg = isDark ? "#262626" : "#FFFFFF";
  const frontCardBorder = isDark ? "#3A3A3A" : "#EBEBEB";
  const lockedCardBg = isDark ? "#1F1F1F" : "#F5F5F5";
  const lockedCardBorder = isDark ? "#303030" : "#E5E5E5";
  const lockedFooterBg = isDark ? "#2B2B2B" : "#E2E2E2";
  const titleColor = isDark ? "#FFFFFF" : MAROON;
  const iconColor = theme.colors.text;
  const sparklePrimary = isDark ? LIME : MAROON;
  const scooterStroke = isDark ? "#FFFFFF" : MAROON;
  const lockShackle = isDark ? "#666666" : "#B5B5B5";
  const lockBody = isDark ? "#4A4A4A" : "#C4C4C4";
  const lockKeyhole = isDark ? "#1F1F1F" : "#FFFFFF";

  return (
    <NativeBottomSheet isPresented={isPresented} onClose={onClose}>
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: insets.bottom + 8,
        }}
      >
        <View className="flex-row mb-4">
          <Pressable
            onPress={onClose}
            className="h-10 w-10 items-center justify-center rounded-full active:opacity-75"
            style={{
              backgroundColor: isDark ? "#2A2A2A" : "#FFFFFF",
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          >
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
              <Path
                d="M18 6L6 18M6 6l12 12"
                stroke={iconColor}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
          </Pressable>
        </View>

        <View className="items-center gap-3 mb-6">
          <View className="flex-row items-center justify-center gap-2.5">
            <View className="relative items-center justify-center">
              <Svg width={136} height={50} viewBox="0 0 136 50">
                <Polygon
                  points="0,6 136,0 136,46 4,50"
                  fill={isDark ? LIME : MAROON}
                />
              </Svg>
              <View className="absolute inset-0 items-center justify-center">
                <Text
                  style={{
                    color: isDark ? "#141414" : LIME,
                    fontSize: 28,
                    lineHeight: 32,
                    fontWeight: "900",
                  }}
                >
                  {t("home.freeDeliveriesBadge")}
                </Text>
              </View>
            </View>

            <Text
              style={{
                color: theme.colors.text,
                fontSize: 28,
                lineHeight: 32,
                fontWeight: "800",
              }}
            >
              {t("home.freeDeliveriesWord")}
            </Text>
          </View>

          <Text
            className="text-center px-3"
            style={{
              color: theme.colors.textSecondary,
              fontSize: 15,
              lineHeight: 21,
              fontWeight: "500",
            }}
          >
            {t("home.freeDeliveriesSubtitle")}
          </Text>
        </View>

        <View className="relative h-52 items-center justify-center mb-6">
          <View className="absolute left-2 bottom-6">
            <SparkleStar color={sparklePrimary} size={22} />
          </View>
          <View className="absolute left-8 top-10">
            <SparkleStar color={ORANGE} size={16} />
          </View>
          <View className="absolute right-2 bottom-8">
            <SparkleStar color={sparklePrimary} size={22} />
          </View>
          <View className="absolute right-8 top-10">
            <SparkleStar color={ORANGE} size={16} />
          </View>

          <View
            style={{
              position: "absolute",
              height: 168,
              width: 112,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: lockedCardBorder,
              backgroundColor: lockedCardBg,
              justifyContent: "space-between",
              overflow: "hidden",
              transform: [{ translateX: 72 }, { rotate: "4deg" }],
            }}
          >
            <View className="items-center pt-3">
              <Text
                style={{
                  color: theme.colors.textTertiary,
                  fontSize: 15,
                  lineHeight: 16,
                  fontWeight: "900",
                }}
              >
                {t("home.cardFree")}
              </Text>
              <Text
                style={{
                  color: theme.colors.textTertiary,
                  fontSize: 10,
                  lineHeight: 12,
                  fontWeight: "700",
                }}
              >
                {t("home.cardDelivery")}
              </Text>
            </View>
            <View className="items-center">
              <LockGlyph
                shackleColor={lockShackle}
                bodyColor={lockBody}
                keyholeColor={lockKeyhole}
              />
            </View>
            <View
              className="py-1.5 items-center"
              style={{ backgroundColor: lockedFooterBg }}
            >
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: 10,
                  fontWeight: "700",
                }}
              >
                {t("home.orderThird")}
              </Text>
            </View>
          </View>

          <View
            style={{
              position: "absolute",
              height: 174,
              width: 116,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: lockedCardBorder,
              backgroundColor: lockedCardBg,
              justifyContent: "space-between",
              overflow: "hidden",
              transform: [{ translateX: 28 }, { rotate: "1deg" }],
            }}
          >
            <View className="items-center pt-3">
              <Text
                style={{
                  color: theme.colors.textTertiary,
                  fontSize: 15,
                  lineHeight: 16,
                  fontWeight: "900",
                }}
              >
                {t("home.cardFree")}
              </Text>
              <Text
                style={{
                  color: theme.colors.textTertiary,
                  fontSize: 10,
                  lineHeight: 12,
                  fontWeight: "700",
                }}
              >
                {t("home.cardDelivery")}
              </Text>
            </View>
            <View className="items-center">
              <LockGlyph
                shackleColor={lockShackle}
                bodyColor={lockBody}
                keyholeColor={lockKeyhole}
              />
            </View>
            <View
              className="py-1.5 items-center"
              style={{ backgroundColor: lockedFooterBg }}
            >
              <Text
                style={{
                  color: theme.colors.textSecondary,
                  fontSize: 10,
                  fontWeight: "700",
                }}
              >
                {t("home.orderSecond")}
              </Text>
            </View>
          </View>

          <View
            style={{
              height: 184,
              width: 128,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: frontCardBorder,
              backgroundColor: frontCardBg,
              justifyContent: "space-between",
              overflow: "hidden",
              transform: [{ translateX: -52 }, { rotate: "-6deg" }],
              shadowColor: "#000000",
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: isDark ? 0.35 : 0.12,
              shadowRadius: 14,
              elevation: 6,
            }}
          >
            <View className="items-center pt-3">
              <Text
                style={{
                  color: titleColor,
                  fontSize: 21,
                  lineHeight: 22,
                  fontWeight: "900",
                }}
              >
                {t("home.cardFree")}
              </Text>
              <Text
                style={{
                  color: titleColor,
                  fontSize: 13,
                  lineHeight: 15,
                  fontWeight: "800",
                }}
              >
                {t("home.cardDelivery")}
              </Text>
            </View>

            <View className="items-center">
              <Svg width={66} height={48} viewBox="0 0 68 50" fill="none">
                <Rect
                  x={4}
                  y={24}
                  width={10}
                  height={3}
                  rx={1.5}
                  fill={scooterStroke}
                />
                <Rect
                  x={10}
                  y={31}
                  width={8}
                  height={3}
                  rx={1.5}
                  fill={scooterStroke}
                />
                <Circle cx={28} cy={40} r={6} fill={scooterStroke} />
                <Circle cx={52} cy={40} r={6} fill={scooterStroke} />
                <Path
                  d="M28 40l6-14h12l6 14M44 26v-8h7"
                  stroke={ORANGE}
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Rect
                  x={18}
                  y={14}
                  width={14}
                  height={12}
                  rx={2.5}
                  fill={ORANGE}
                />
                <Circle cx={40} cy={10} r={4.5} fill={scooterStroke} />
                <Path
                  d="M35 24l4-9 6 6"
                  stroke={ORANGE}
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </View>

            <View
              className="py-1.5 items-center"
              style={{ backgroundColor: theme.colors.primary }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 11,
                  fontWeight: "800",
                }}
              >
                {t("home.orderFirst")}
              </Text>
            </View>
          </View>
        </View>

        <NativeButton label={t("home.shopGroceries")} onPress={onClose} />
      </View>
    </NativeBottomSheet>
  );
}
