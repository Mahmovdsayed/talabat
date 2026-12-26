import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

interface AuthProviderButtonProps {
  icon: ReactNode;
  label: string;
  onPress?: () => void;
}

export function AuthProviderButton({
  icon,
  label,
  onPress,
}: AuthProviderButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      className="h-13 flex-row items-center justify-center gap-3 rounded-full border border-border-strong bg-surface px-5 active:bg-surface-secondary"
    >
      <View className="items-center justify-center">{icon}</View>
      <Text className="font-medium text-base text-foreground">{label}</Text>
    </Pressable>
  );
}
