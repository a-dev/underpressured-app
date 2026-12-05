import type { ImageMetadata } from "astro";

import type { Locale } from "../shared/config/locale";

export const screenshotNames = [
  "02-preset-web",
  "03-preset-popover",
  "04-processing",
  "05-finished",
  "07-missing-output",
  "08-filter-failed",
  "09-replace-originals",
  "10-settings-general",
  "11-export-folder-menu",
  "12-grant-access",
  "13-conversion-hint",
  "14-settings-support",
  "15-settings-updates",
] as const;

export type ScreenshotName = (typeof screenshotNames)[number];

/** List only the site languages and the used files: every match ships, used or not. */
export const screenshotFiles = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/screenshots/{en-US,es-ES,de-DE,pt-BR,fr-FR,ja,zh-Hans,ar-SA}/{light,dark}/{02-preset-web,03-preset-popover,04-processing,05-finished,07-missing-output,08-filter-failed,09-replace-originals,10-settings-general,11-export-folder-menu,12-grant-access,13-conversion-hint,14-settings-support,15-settings-updates}.png",
  { eager: true },
);

export function screenshot(locale: Locale, name: ScreenshotName): ImageMetadata {
  const file = screenshotFiles[`../assets/screenshots/${locale}/light/${name}.png`];
  if (!file) throw new Error(`Missing screenshot for ${locale}: ${name}.png`);
  return file.default;
}

export function darkScreenshot(locale: Locale, name: ScreenshotName): ImageMetadata | undefined {
  return screenshotFiles[`../assets/screenshots/${locale}/dark/${name}.png`]?.default;
}
