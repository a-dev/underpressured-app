import { describe, expect, it } from "vitest";

import { langs, siteLanguages } from "../shared/config/locale";
import {
  darkScreenshot,
  screenshot,
  screenshotFiles,
  screenshotNames,
  type ScreenshotName,
} from "./screenshots";

const siteLocales = langs.map((lang) => siteLanguages[lang].locale);

describe("screenshots", () => {
  it.each(siteLocales.flatMap((locale) => screenshotNames.map((name) => [locale, name] as const)))(
    "resolves %s %s",
    (locale, name) => {
      expect(screenshot(locale, name)).toBeDefined();
    },
  );

  it("globs all required light screenshots and no stray files", () => {
    const expectedLight = siteLocales
      .flatMap((locale) =>
        screenshotNames.map((name) => `../assets/screenshots/${locale}/light/${name}.png`),
      )
      .toSorted();
    const allowedKeys = new Set(
      siteLocales.flatMap((locale) =>
        (["light", "dark"] as const).flatMap((theme) =>
          screenshotNames.map((name) => `../assets/screenshots/${locale}/${theme}/${name}.png`),
        ),
      ),
    );
    const actualKeys = Object.keys(screenshotFiles).toSorted();

    for (const key of expectedLight) {
      expect(actualKeys).toContain(key);
    }
    for (const key of actualKeys) {
      expect(allowedKeys.has(key)).toBe(true);
    }
  });

  it("looks up optional dark screenshots by locale and name", () => {
    for (const locale of siteLocales) {
      for (const name of screenshotNames) {
        const expected =
          screenshotFiles[`../assets/screenshots/${locale}/dark/${name}.png`]?.default;
        expect(darkScreenshot(locale, name)).toBe(expected);
      }
    }
    expect(darkScreenshot("en-US", "missing" as ScreenshotName)).toBeUndefined();
  });

  it("throws when asked for an unknown screenshot", () => {
    expect(() => screenshot("en-US", "missing" as ScreenshotName)).toThrow(
      "Missing screenshot for en-US: missing.png",
    );
  });
});
