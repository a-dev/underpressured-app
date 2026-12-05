import type { ImageMetadata } from "astro";

export type ScreenshotName =
  | "02-preset-web"
  | "03-preset-popover"
  | "04-processing"
  | "05-finished"
  | "07-missing-output"
  | "08-filter-failed"
  | "09-replace-originals"
  | "10-settings-general";

/** `#screenshots` points at the site locale's folder (see `vite.shared.ts`). List only used files: unused matches still ship. */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "#screenshots/{02-preset-web,03-preset-popover,04-processing,05-finished,07-missing-output,08-filter-failed,09-replace-originals,10-settings-general}.png",
  { eager: true },
);

export function screenshot(name: ScreenshotName): ImageMetadata {
  const entry = Object.entries(files).find(([path]) => path.endsWith(`/${name}.png`));
  if (!entry) throw new Error(`Missing screenshot for the site locale: ${name}.png`);
  return entry[1].default;
}
