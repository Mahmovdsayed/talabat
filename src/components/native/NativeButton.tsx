import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import { Button, Host, Text as SwiftText } from "@expo/ui/swift-ui";
import {
  buttonBorderShape,
  buttonStyle,
  controlSize,
  disabled as swiftDisabled,
  foregroundStyle,
  frame,
  tint,
} from "@expo/ui/swift-ui/modifiers";
import { Platform, Pressable, Text } from "react-native";

interface NativeButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

export function NativeButton({
  label,
  onPress,
  disabled = false,
}: NativeButtonProps) {
  const { mode, theme } = useAppTheme();
  const { isRTL } = useLanguage();

  if (Platform.OS === "ios") {
    return (
      <Host
        matchContents={{ vertical: true }}
        colorScheme={mode}
        layoutDirection={isRTL ? "rightToLeft" : "leftToRight"}
        seedColor={theme.colors.primary}
        style={{ width: "100%" }}
      >
        <Button
          onPress={onPress}
          modifiers={[
            buttonStyle("borderedProminent"),
            buttonBorderShape("capsule"),
            controlSize("large"),
            tint(disabled ? theme.colors.backgroundTertiary : theme.colors.primary),
            swiftDisabled(disabled),
            frame({ maxWidth: 1000 }),
          ]}
        >
          <SwiftText
            modifiers={[
              foregroundStyle(disabled ? theme.colors.textTertiary : "#FFFFFF"),
              frame({ maxWidth: 1000 }),
            ]}
          >
            {label}
          </SwiftText>
        </Button>
      </Host>
    );
  }

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      className={`h-13 items-center justify-center rounded-full ${
        disabled ? "bg-default" : "bg-primary active:opacity-90"
      }`}
    >
      <Text
        className={`font-semibold text-base ${
          disabled ? "text-text-tertiary" : "text-white"
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
