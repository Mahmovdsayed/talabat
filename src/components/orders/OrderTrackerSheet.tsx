import { NativeBottomSheet } from "@/components/native/NativeBottomSheet";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface OrderTrackerSheetProps {
  isPresented: boolean;
  onClose: () => void;
  storeName: string;
  placedAt?: string;
}

export function OrderTrackerSheet({
  isPresented,
  onClose,
  storeName,
  placedAt = "12:46pm",
}: OrderTrackerSheetProps) {
  const insets = useSafeAreaInsets();
  const { isDark, theme } = useAppTheme();
  const { t } = useLanguage();

  const steps = [
    { label: t("tracking.stepPlaced"), state: "done" as const, time: placedAt },
    { label: t("tracking.stepFindingRider"), state: "active" as const },
    { label: `${storeName} ${t("tracking.stepConfirming")}`, state: "active" as const },
    { label: `${t("tracking.stepRiderToStore")} ${storeName}`, state: "pending" as const },
    { label: t("tracking.stepPreparing"), state: "pending" as const },
    { label: t("tracking.stepOnTheWay"), state: "pending" as const },
    { label: t("tracking.stepDroppingOff"), state: "pin" as const },
  ];

  return (
    <NativeBottomSheet isPresented={isPresented} onClose={onClose}>
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: insets.bottom + 20,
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
            <SymbolView
              name="xmark"
              size={15}
              weight="semibold"
              tintColor={theme.colors.text}
            />
          </Pressable>
        </View>

        <View className="flex-row mb-5">
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 22,
              lineHeight: 28,
              fontWeight: "800",
            }}
          >
            {t("tracking.sheetTitle")}
          </Text>
        </View>

        <View>
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const isCompleted = step.state === "done";
            const isActive = step.state === "active";

            return (
              <View key={step.label} className="flex-row items-start gap-3.5">
                <View className="items-center w-6">
                  {isCompleted ? (
                    <View
                      className="h-5 w-5 rounded-full items-center justify-center"
                      style={{ backgroundColor: theme.colors.text }}
                    >
                      <SymbolView
                        name="checkmark"
                        size={10}
                        weight="bold"
                        tintColor={theme.colors.background}
                      />
                    </View>
                  ) : isActive ? (
                    <View
                      className="h-4 w-4 rounded-full mt-0.5"
                      style={{
                        borderWidth: 2,
                        borderColor: theme.colors.text,
                        backgroundColor: theme.colors.surface,
                      }}
                    />
                  ) : step.state === "pin" ? (
                    <SymbolView
                      name="mappin.circle.fill"
                      size={18}
                      tintColor={theme.colors.borderStrong}
                    />
                  ) : (
                    <View
                      className="h-2.5 w-2.5 rounded-full mt-1"
                      style={{ backgroundColor: theme.colors.borderStrong }}
                    />
                  )}

                  {!isLast && (
                    <View
                      style={{
                        width: 1.5,
                        height: 28,
                        backgroundColor:
                          index < 2
                            ? theme.colors.text
                            : theme.colors.borderStrong,
                        marginVertical: 2,
                      }}
                    />
                  )}
                </View>

                <View className="flex-1 flex-row items-center justify-between pb-3">
                  <Text
                    style={{
                      color:
                        isCompleted || isActive
                          ? theme.colors.text
                          : theme.colors.textTertiary,
                      fontSize: 15,
                      fontWeight: isCompleted || isActive ? "600" : "400",
                      flex: 1,
                    }}
                  >
                    {step.label}
                  </Text>
                  {step.time && (
                    <Text
                      style={{
                        color: theme.colors.textSecondary,
                        fontSize: 13,
                        fontWeight: "500",
                      }}
                    >
                      {step.time}
                    </Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </NativeBottomSheet>
  );
}
