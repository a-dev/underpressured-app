import { describe, expect, it } from "vitest";

import { langStaticPaths, localizePath, pagePath, stripLang, toLang } from "./i18n";

describe("localizePath", () => {
  it.each([
    ["/", "en", "/"],
    ["/help", "en", "/help"],
    ["/#whats-new", "en", "/#whats-new"],
    ["/", "es", "/es"],
    ["/help", "es", "/es/help"],
    ["/help#presets", "es", "/es/help#presets"],
    ["/#whats-new", "es", "/es#whats-new"],
    ["/es/help", "en", "/help"],
    ["/es/help", "es", "/es/help"],
    ["#presets", "es", "#presets"],
    ["https://example.test/help", "es", "https://example.test/help"],
    ["mailto:support@underpressured.app", "es", "mailto:support@underpressured.app"],
  ] as const)("maps %s to %s as %s", (path, lang, expected) => {
    expect(localizePath(path, lang)).toBe(expected);
  });
});

describe("stripLang", () => {
  it("removes a non-default language prefix and keeps other paths", () => {
    expect(stripLang("/es")).toBe("/");
    expect(stripLang("/es/compare")).toBe("/compare");
    expect(stripLang("/compare")).toBe("/compare");
    expect(stripLang("/essays")).toBe("/essays");
  });
});

describe("toLang", () => {
  it("falls back to English for unknown values", () => {
    expect(toLang("es")).toBe("es");
    expect(toLang(undefined)).toBe("en");
    expect(toLang("xx")).toBe("en");
  });
});

describe("langStaticPaths", () => {
  it("serves English without a prefix", () => {
    expect(langStaticPaths()).toEqual([
      { params: { lang: undefined } },
      { params: { lang: "es" } },
      { params: { lang: "pt" } },
      { params: { lang: "de" } },
      { params: { lang: "fr" } },
      { params: { lang: "ar" } },
      { params: { lang: "ja" } },
      { params: { lang: "zh" } },
    ]);
  });
});

describe("pagePath", () => {
  it.each([
    ["/", "/"],
    ["/index.html", "/"],
    ["/es.html", "/es"],
    ["/es/help.html", "/es/help"],
    ["/help/", "/help"],
    ["//help", "/help"],
  ])("normalizes %s to %s", (pathname, expected) => {
    expect(pagePath(pathname)).toBe(expected);
  });
});
