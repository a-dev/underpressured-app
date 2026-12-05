import { describe, expect, it } from "vitest";

import { screenshot, screenshotFiles, screenshotNames, type ScreenshotName } from "./screenshots";

describe("screenshots", () => {
  it.each(screenshotNames)("resolves %s via screenshot()", (name) => {
    expect(screenshot(name)).toBeDefined();
  });

  it("matches the glob keys 1-to-1 with screenshotNames", () => {
    const globNames = Object.keys(screenshotFiles)
      .map(
        (path) =>
          path
            .split("/")
            .pop()
            ?.replace(/\.png$/, "") ?? "",
      )
      .toSorted();

    expect(globNames).toEqual([...screenshotNames].toSorted());
  });

  it("throws when asked for an unknown screenshot", () => {
    expect(() => screenshot("missing" as ScreenshotName)).toThrow(
      "Missing screenshot for the site locale: missing.png",
    );
  });
});
