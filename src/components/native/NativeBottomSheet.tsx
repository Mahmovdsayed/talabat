import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import {
  BottomSheet,
  Group,
  Host,
  Rectangle,
  RNHostView,
} from "@expo/ui/swift-ui";
import { foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import type { ReactElement } from "react";
import { Modal, Platform, Pressable, View } from "react-native";

interface NativeBottomSheetProps {
  isPresented: boolean;
  onClose: () => void;
  children: ReactElement;
}

export function NativeBottomSheet({
  isPresented,
  onClose,
  children,
}: NativeBottomSheetProps) {
  const { mode, theme } = useAppTheme();
  const { isRTL } = useLanguage();

  if (Platform.OS === "ios") {
    return (
      <Host
        colorScheme={mode}
        layoutDirection={isRTL ? "rightToLeft" : "leftToRight"}
        seedColor={theme.colors.primary}
        pointerEvents="none"
        style={{ position: "absolute", width: 0, height: 0 }}
      >
        <BottomSheet
          isPresented={isPresented}
          onIsPresentedChange={(open) => {
            if (!open) {
              onClose();
            }
          }}
          presentationBackground={
            <Rectangle modifiers={[foregroundStyle(theme.colors.surface)]} />
          }
          fitToContents
        >
          <Group>
            <RNHostView matchContents={{ vertical: true }}>
              {children}
            </RNHostView>
          </Group>
        </BottomSheet>
      </Host>
    );
  }

  return (
    <Modal
      visible={isPresented}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end bg-black/45">
        <Pressable className="flex-1" onPress={onClose} />
        <View
          className="rounded-t-3xl"
          style={{ backgroundColor: theme.colors.surface }}
        >
          {children}
        </View>
      </View>
    </Modal>
  );
}
