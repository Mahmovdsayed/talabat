import { useLanguage } from "@/hooks/useLanguage";
import { Pressable, Text } from "react-native";

export function LanguageTogglePill() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Pressable
      onPress={toggleLanguage}
      className="rounded-full bg-surface/90 border border-border px-3.5 py-1.5 active:opacity-80"
    >
      <Text className="font-semibold text-xs text-foreground">
        {language === "ar" ? "EN" : "العربية"}
      </Text>
    </Pressable>
  );
}
