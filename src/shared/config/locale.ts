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
  en: { locale: "en-US", ogLocale: "en_US", name: "English" },
  es: { locale: "es-ES", ogLocale: "es_ES", name: "Español" },
  de: { locale: "de-DE", ogLocale: "de_DE", name: "Deutsch" },
  pt: { locale: "pt-BR", ogLocale: "pt_BR", name: "Português" },
  fr: { locale: "fr-FR", ogLocale: "fr_FR", name: "Français" },
  ja: { locale: "ja", ogLocale: "ja_JP", name: "日本語" },
  zh: { locale: "zh-Hans", ogLocale: "zh_CN", name: "简体中文" },
} as const satisfies Record<string, { locale: Locale; ogLocale: string; name: string }>;

export type Lang = keyof typeof siteLanguages;

export const defaultLang = "en" satisfies Lang;

export const langs = Object.keys(siteLanguages) as Lang[];
