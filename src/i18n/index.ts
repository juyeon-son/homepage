import type { Locale, Translations } from "./types";
import ko from "./ko";
import en from "./en";
import zh from "./zh";

export type { Locale, Translations };

export const locales: Locale[] = ["ko", "en", "zh"];

export const localeLabels: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  zh: "中文",
};

const translations: Record<Locale, Translations> = { ko, en, zh };

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
