import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import type { ScreenshotName } from "../../screenshots";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";
import type { Block } from "./types";

export type * from "./types";
export type HelpContent = Localized<typeof en, ScreenshotName | Block["type"]>;

const byLang: Record<Lang, HelpContent> = { en, es, de };

export const helpContent = (lang: Lang): HelpContent => byLang[lang];
