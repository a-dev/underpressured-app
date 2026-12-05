import type { Lang } from "../../../shared/config/locale";
import type { Localized } from "../../../shared/lib/i18n";
import * as en from "./en";
import * as es from "./es";

export type SupportContent = Localized<typeof en>;

const byLang: Record<Lang, SupportContent> = { en, es };

export const supportContent = (lang: Lang): SupportContent => byLang[lang];
