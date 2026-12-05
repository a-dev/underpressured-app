import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import type { ScreenshotName } from "../../screenshots";
import * as ar from "./ar";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";
import * as fr from "./fr";
import * as ja from "./ja";
import * as pt from "./pt";
import type { Block } from "./types";
import * as zh from "./zh";

export type * from "./types";
export type HelpContent = Localized<typeof en, ScreenshotName | Block["type"]>;

const byLang: Record<Lang, HelpContent> = { en, es, de, pt, fr, ja, zh, ar };

export const helpContent = (lang: Lang): HelpContent => byLang[lang];
