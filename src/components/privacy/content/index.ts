import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import * as ar from "./ar";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";
import * as fr from "./fr";
import * as ja from "./ja";
import * as pt from "./pt";
import * as zh from "./zh";

export type * from "./types";
export type PrivacyContent = Localized<typeof en>;

const byLang: Record<Lang, PrivacyContent> = { en, es, de, pt, fr, ja, zh, ar };

export const privacyContent = (lang: Lang): PrivacyContent => byLang[lang];
