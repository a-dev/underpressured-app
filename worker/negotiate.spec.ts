import { describe, expect, it } from "vitest";
import { negotiate } from "./negotiate";

describe("negotiate", () => {
  it.each([
    [null, "html"],
    ["", "html"],
    ["*/*", "html"],
    ["text/*", "html"],
    ["text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", "html"],
    ["text/html, text/markdown;q=0.5", "html"],
    ["text/markdown;q=0, text/html", "html"],
    ["text/markdown;q=0", "none"],
    ["text/markdown", "markdown"],
    ["text/markdown, text/html", "markdown"],
    ["text/html, text/markdown", "markdown"],
    ["text/markdown, text/html;q=0.9, */*;q=0.8", "markdown"],
    ["text/markdown;q=0.5, */*;q=0.5", "markdown"],
    ["TEXT/Markdown; Q=1", "markdown"],
    ["image/png", "none"],
    ["application/json", "none"],
    ["text/html;q=0", "none"],
  ] as const)("Accept %j → %s", (accept, expected) => {
    expect(negotiate(accept)).toBe(expected);
  });
});
