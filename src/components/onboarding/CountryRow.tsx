import { CountryFlag } from "@/components/onboarding/CountryFlag";
import type { Country } from "@/types/country";
import { Pressable, Text } from "react-native";

interface CountryRowProps {
  country: Country;
  label: string;
  onPress: (country: Country) => void;
  showDivider?: boolean;
}

export function CountryRow({
  country,
  label,
  onPress,
  showDivider = true,
}: CountryRowProps) {
  return (
    <Pressable
      onPress={() => onPress(country)}
      className={`flex-row items-center gap-4 py-4 active:bg-surface-secondary ${
        showDivider ? "border-b border-divider" : ""
      }`}
    >
      <CountryFlag code={country.code} size={28} />
      <Text className="font-medium text-base text-foreground">{label}</Text>
    </Pressable>
  );
}
