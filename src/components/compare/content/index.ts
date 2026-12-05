import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import * as en from "./en";
import * as es from "./es";

export type * from "./types";
export type CompareContent = Localized<typeof en>;

const byLang: Record<Lang, CompareContent> = { en, es };

export const compareContent = (lang: Lang): CompareContent => byLang[lang];
