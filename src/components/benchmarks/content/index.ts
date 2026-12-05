import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";
import * as fr from "./fr";
import * as pt from "./pt";

export type * from "./types";
export type BenchmarksContent = Localized<typeof en>;

const byLang: Record<Lang, BenchmarksContent> = { en, es, de, pt, fr };

export const benchmarksContent = (lang: Lang): BenchmarksContent => byLang[lang];
