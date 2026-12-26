export type ThemePreference = "light" | "dark" | "system";
export type ResolvedThemeMode = "light" | "dark";
export type Language = "en" | "ar";

export interface SavedLocation {
  latitude: number;
  longitude: number;
  label: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  marketingOptIn: boolean;
  isGuest: boolean;
  location: SavedLocation | null;
}
