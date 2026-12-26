import type { Language } from "@/types/app";
import { ar } from "./ar";
import { en } from "./en";

export const translations = {
  en,
  ar,
} as const;

type Join<K, P> = K extends string | number
  ? P extends string | number
    ? `${K}.${P}`
    : never
  : never;

type Leaves<T> = T extends object
  ? { [K in keyof T]-?: T[K] extends object ? Join<K, Leaves<T[K]>> : K }[keyof T]
  : never;

export type TranslationKey = Leaves<typeof en>;

export function translate(language: Language, key: TranslationKey): string {
  const parts = key.split(".");
  let current: unknown = translations[language];

  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }

  return typeof current === "string" ? current : key;
}
