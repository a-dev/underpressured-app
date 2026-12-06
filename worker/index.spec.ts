import { describe, expect, it } from "vitest";

import worker from "./index";

const env = {
  ASSETS: {
    fetch: async () => new Response("<html></html>", { headers: { "Content-Type": "text/html" } }),
  },
};

const get = (url: string, method = "GET") => worker.fetch(new Request(url, { method }), env);

describe("canonical redirects", () => {
  it.each([
    ["https://www.underpressured.app/", "https://underpressured.app/"],
    [
      "https://www.underpressured.app/benchmarks?ref=x",
      "https://underpressured.app/benchmarks?ref=x",
    ],
    ["https://www.underpressured.app/de/help/", "https://underpressured.app/de/help"],
    ["https://underpressured.app/compare/", "https://underpressured.app/compare"],
    ["https://underpressured.app/compare.html", "https://underpressured.app/compare"],
    ["https://underpressured.app/de/index.html", "https://underpressured.app/de"],
  ])("sends %s to %s with a 301", async (from, to) => {
    const response = await get(from);
    expect(response.status).toBe(301);
    expect(response.headers.get("Location")).toBe(to);
  });

  it.each(["https://underpressured.app/", "https://underpressured.app/compare"])(
    "serves the canonical URL %s",
    async (url) => {
      expect((await get(url)).status).toBe(200);
    },
  );

  it("passes a POST through without a redirect", async () => {
    expect((await get("https://underpressured.app/compare/", "POST")).status).toBe(200);
  });
});
