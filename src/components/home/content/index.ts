import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import type { ScreenshotName } from "../../screenshots";
import * as de from "./de";
import * as en from "./en";
import * as es from "./es";
import * as fr from "./fr";
import * as pt from "./pt";

export type HomeContent = Localized<typeof en, ScreenshotName>;

const byLang: Record<Lang, HomeContent> = { en, es, de, pt, fr };

export const homeContent = (lang: Lang): HomeContent => byLang[lang];
