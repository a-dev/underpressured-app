import { describe, expect, it } from "vitest";

import { langs, siteLanguages } from "../shared/config/locale";
import { screenshot, screenshotFiles, screenshotNames, type ScreenshotName } from "./screenshots";

const siteLocales = langs.map((lang) => siteLanguages[lang].locale);

describe("screenshots", () => {
  it.each(siteLocales.flatMap((locale) => screenshotNames.map((name) => [locale, name] as const)))(
    "resolves %s %s",
    (locale, name) => {
      expect(screenshot(locale, name)).toBeDefined();
    },
  );

  it("globs exactly the site languages and screenshot names", () => {
    const expected = siteLocales
      .flatMap((locale) =>
        screenshotNames.map((name) => `../assets/screenshots/${locale}/light/${name}.png`),
      )
      .toSorted();

    expect(Object.keys(screenshotFiles).toSorted()).toEqual(expected);
  });

  it("throws when asked for an unknown screenshot", () => {
    expect(() => screenshot("en-US", "missing" as ScreenshotName)).toThrow(
      "Missing screenshot for en-US: missing.png",
    );
  });
});
