import { useAppTheme } from "@/hooks/useAppTheme";
import { useLanguage } from "@/hooks/useLanguage";
import type { ReactNode } from "react";
import { TextInput, View, type TextInputProps } from "react-native";

interface OnboardingTextInputProps
  extends Omit<TextInputProps, "placeholderTextColor"> {
  containerClassName: string;
  inputClassName?: string;
  trailing?: ReactNode;
}

export function OnboardingTextInput({
  containerClassName,
  inputClassName = "text-base text-foreground",
  trailing,
  style,
  ...inputProps
}: OnboardingTextInputProps) {
  const { theme } = useAppTheme();
  const { isRTL } = useLanguage();

  return (
    <View className={containerClassName}>
      <TextInput
        {...inputProps}
        placeholderTextColor={theme.colors.textTertiary}
        className={inputClassName}
        style={[
          {
            fontFamily: theme.fonts.regular,
            writingDirection: isRTL ? "rtl" : "ltr",
          },
          style,
        ]}
      />
      {trailing}
    </View>
  );
}
