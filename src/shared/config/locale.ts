/** The one place to switch the site locale. Screenshot folders use these names. */
export const locales = [
  "en-US",
  "es-ES",
  "pt-BR",
  "de-DE",
  "fr-FR",
  "ar-SA",
  "ja",
  "zh-Hans",
] as const;

export type Locale = (typeof locales)[number];

export const siteLocale: Locale = "en-US";
