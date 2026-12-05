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

export const siteLanguages = {
  en: { locale: "en-US", ogLocale: "en_US", name: "English", dir: "ltr" },
  es: { locale: "es-ES", ogLocale: "es_ES", name: "Español", dir: "ltr" },
  pt: { locale: "pt-BR", ogLocale: "pt_BR", name: "Português", dir: "ltr" },
  de: { locale: "de-DE", ogLocale: "de_DE", name: "Deutsch", dir: "ltr" },
  fr: { locale: "fr-FR", ogLocale: "fr_FR", name: "Français", dir: "ltr" },
  ar: { locale: "ar-SA", ogLocale: "ar_SA", name: "العربية", dir: "rtl" },
  ja: { locale: "ja", ogLocale: "ja_JP", name: "日本語", dir: "ltr" },
  zh: { locale: "zh-Hans", ogLocale: "zh_CN", name: "简体中文", dir: "ltr" },
} as const satisfies Record<
  string,
  { locale: Locale; ogLocale: string; name: string; dir: "ltr" | "rtl" }
>;

export type Lang = keyof typeof siteLanguages;

export const defaultLang = "en" satisfies Lang;

export const langs = Object.keys(siteLanguages) as Lang[];
