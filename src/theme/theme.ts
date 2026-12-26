export const brand = {
  primary: "#FF5A00",
  primaryHover: "#E64F00",
  primaryPressed: "#CC4600",
  primaryLight: "#FFF0E8",
  primaryMuted: "#FFE1D2",

  secondary: "#292929",
  secondaryLight: "#414141",

  white: "#FFFFFF",
  black: "#000000",
};

const ttCommonsPro = {
  regular: "TTCommonsPro-Regular",
  medium: "TTCommonsPro-Medium",
  semiBold: "TTCommonsPro-DemiBold",
  bold: "TTCommonsPro-Bold",
  extraBold: "TTCommonsPro-ExtraBold",
} as const;

export const fonts = {
  ...ttCommonsPro,
  english: ttCommonsPro,
  arabic: ttCommonsPro,
};

export const typography = {
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 28,
    "4xl": 32,
    "5xl": 36,
    "6xl": 40,
    "7xl": 48,
  },

  lineHeight: {
    xs: 14,
    sm: 18,
    md: 20,
    base: 24,
    lg: 28,
    xl: 30,
    "2xl": 32,
    "3xl": 36,
    "4xl": 40,
    "5xl": 44,
    "6xl": 48,
    "7xl": 56,
  },

  letterSpacing: {
    tighter: -1,
    tight: -0.5,
    normal: 0,
    wide: 0.3,
    wider: 0.6,
  },

  weights: {
    regular: "400",
    medium: "500",
    semiBold: "600",
    bold: "700",
    extraBold: "800",
  },
};

export const lightColors = {
  // Brand
  primary: brand.primary,
  primaryHover: brand.primaryHover,
  primaryPressed: brand.primaryPressed,
  primaryLight: brand.primaryLight,
  primaryMuted: brand.primaryMuted,
  secondary: "#292929",
  background: "#FFFFFF",
  backgroundSecondary: "#F8F8F8",
  backgroundTertiary: "#F2F2F2",
  surface: "#FFFFFF",
  surfaceSecondary: "#F8F8F8",
  surfaceTertiary: "#F1F1F1",
  surfaceElevated: "#FFFFFF",
  text: "#222222",
  textSecondary: "#666666",
  textTertiary: "#999999",
  textDisabled: "#BDBDBD",
  textInverse: "#FFFFFF",
  textOnPrimary: "#FFFFFF",
  border: "#E8E8E8",
  borderSecondary: "#F0F0F0",
  borderStrong: "#D1D1D1",
  divider: "#EEEEEE",
  success: "#168A45",
  successLight: "#E8F6ED",
  successDark: "#116B36",
  warning: "#E99A00",
  warningLight: "#FFF5DC",
  warningDark: "#A96B00",
  error: "#E53935",
  errorLight: "#FDECEC",
  errorDark: "#B71C1C",
  info: "#2385D1",
  infoLight: "#E8F3FC",
  infoDark: "#155E9B",
  delivery: "#168A45",
  rating: "#F5A623",
  discount: "#E53935",
  unavailable: "#A0A0A0",
  overlay: "rgba(0, 0, 0, 0.45)",
  overlayLight: "rgba(0, 0, 0, 0.08)",
  pressed: "rgba(0, 0, 0, 0.05)",
  skeleton: "#EEEEEE",
  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",
};

export const darkColors = {
  primary: "#FF6B1A",
  primaryHover: "#FF813D",
  primaryPressed: "#E65300",
  primaryLight: "#3B2115",
  primaryMuted: "#4A291A",
  secondary: "#E5E5E5",
  background: "#121212",
  backgroundSecondary: "#1A1A1A",
  backgroundTertiary: "#222222",
  surface: "#1C1C1C",
  surfaceSecondary: "#242424",
  surfaceTertiary: "#2C2C2C",
  surfaceElevated: "#292929",
  text: "#F5F5F5",
  textSecondary: "#B5B5B5",
  textTertiary: "#888888",
  textDisabled: "#606060",
  textInverse: "#171717",
  textOnPrimary: "#FFFFFF",
  border: "#333333",
  borderSecondary: "#292929",
  borderStrong: "#484848",
  divider: "#303030",
  success: "#36B86B",
  successLight: "#193B28",
  successDark: "#65D58F",
  warning: "#F3B63F",
  warningLight: "#3D3018",
  warningDark: "#FFD06B",
  error: "#FF5B56",
  errorLight: "#421F1E",
  errorDark: "#FF8580",
  info: "#58A9ED",
  infoLight: "#1B3043",
  infoDark: "#86C2F4",
  delivery: "#36B86B",
  rating: "#F5B544",
  discount: "#FF625C",
  unavailable: "#777777",
  overlay: "rgba(0, 0, 0, 0.7)",
  overlayLight: "rgba(255, 255, 255, 0.06)",
  pressed: "rgba(255, 255, 255, 0.06)",
  skeleton: "#303030",
  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",
};

export const spacing = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
};

export const radius = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  "2xl": 24,
  "3xl": 32,
  full: 9999,
};

export const shadows = {
  none: {
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  sm: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },

  md: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.09,
    shadowRadius: 8,
    elevation: 3,
  },

  lg: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },

  xl: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 10,
  },
};

export const components = {
  button: {
    height: {
      sm: 36,
      md: 46,
      lg: 54,
    },
    radius: radius.full,
    paddingHorizontal: spacing[6],
  },

  input: {
    height: 52,
    radius: radius.xl,
    paddingHorizontal: spacing[4],
    borderWidth: 1,
  },

  card: {
    radius: radius.xl,
    padding: spacing[4],
  },

  badge: {
    radius: radius.full,
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
  },

  avatar: {
    xs: 24,
    sm: 32,
    md: 44,
    lg: 56,
    xl: 72,
    "2xl": 96,
  },

  icon: {
    xs: 14,
    sm: 18,
    md: 22,
    lg: 26,
    xl: 32,
  },
};

export const getFontFamily = (
  language: "en" | "ar",
  weight: keyof typeof fonts.english = "regular",
) => {
  return fonts[language === "ar" ? "arabic" : "english"][weight];
};

export const createTextStyle = (
  language: "en" | "ar",
  size: keyof typeof typography.fontSize = "base",
  weight: keyof typeof fonts.english = "regular",
) => ({
  fontFamily: getFontFamily(language, weight),
  fontSize: typography.fontSize[size],
  lineHeight: typography.lineHeight[size],
  writingDirection: language === "ar" ? ("rtl" as const) : ("ltr" as const),
});

export const createTheme = (mode: "light" | "dark") => ({
  mode,
  isDark: mode === "dark",
  colors: mode === "dark" ? darkColors : lightColors,
  brand,
  fonts,
  typography,
  spacing,
  radius,
  shadows,
  components,
});

export const theme = createTheme("light");

export type Theme = ReturnType<typeof createTheme>;
export type ThemeMode = "light" | "dark";
export type ThemeColors = typeof lightColors;
export type AppLanguage = "en" | "ar";

export default theme;
