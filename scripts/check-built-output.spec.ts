import { spawnSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, describe, expect, it } from "vitest";

const directories: string[] = [];

afterEach(async () => {
  await Promise.all(directories.splice(0).map((directory) => rm(directory, { recursive: true })));
});

async function checkOutput({
  body = '<a href="#target">Target</a><h1 id="target">Home</h1>',
  head = '<link rel="canonical" href="https://underpressured.app/">',
  sitemap = ["https://underpressured.app/"],
  extraFiles = {},
}: {
  body?: string;
  head?: string;
  sitemap?: string | string[];
  extraFiles?: Record<string, string>;
} = {}) {
  const directory = await mkdtemp(path.join(tmpdir(), "underpressured-output-"));
  directories.push(directory);
  const sitemapUrls = Array.isArray(sitemap) ? sitemap : [sitemap];
  const urlEntries = sitemapUrls.map((loc) => `<url><loc>${loc}</loc></url>`).join("");
  await Promise.all([
    writeFile(
      path.join(directory, "index.html"),
      `<html><head><title>Home</title><meta name="description" content="Description">${head}</head><body>${body}</body></html>`,
    ),
    writeFile(path.join(directory, "sitemap.xml"), `<urlset>${urlEntries}</urlset>`),
    ...Object.entries(extraFiles).map(([name, content]) =>
      writeFile(path.join(directory, name), content),
    ),
  ]);
  return spawnSync(process.execPath, ["scripts/check-built-output.mjs", directory], {
    cwd: process.cwd(),
    encoding: "utf8",
  });
}

describe("built output validator", () => {
  it("accepts a page with matching metadata, sitemap, and fragment", async () => {
    const result = await checkOutput();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Built output check passed");
  });

  it.each([
    ["missing page", '<a href="/missing/">Missing</a>', "internal link has no built page"],
    ["missing fragment", '<a href="#missing">Missing</a>', 'fragment target "missing"'],
    ["duplicate id", '<h1 id="same">One</h1><p id="same">Two</p>', 'duplicate id "same"'],
    ["missing image", '<img src="/missing.png">', "local asset does not exist"],
    [
      "missing image after > in quoted attribute",
      '<img alt="Settings > General" src="/missing.png">',
      "local asset does not exist",
    ],
    ["missing poster", '<video poster="/missing.png"></video>', "local asset does not exist"],
    ["missing srcset image", '<img srcset="/missing.png 1x">', "local asset does not exist"],
  ])("rejects %s", async (_name, body, message) => {
    const result = await checkOutput({ body });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(message);
  });

  it("allows external links and assets", async () => {
    const result = await checkOutput({
      body: '<a href="https://example.test/page">External</a><img src="https://example.test/image.png">',
    });
    expect(result.status).toBe(0);
  });

  it.each([
    ["missing canonical", "", "expected one canonical link"],
    [
      "wrong canonical origin",
      '<link rel="canonical" href="https://example.test/">',
      "canonical URL does not match",
    ],
    [
      "canonical query",
      '<link rel="canonical" href="https://underpressured.app/?query=1">',
      "canonical URL does not match",
    ],
    [
      "noindex page with canonical",
      '<meta name="robots" content="noindex"><link rel="canonical" href="https://underpressured.app/">',
      "noindex page must not declare a canonical URL",
    ],
  ])("rejects %s", async (_name, head, message) => {
    const result = await checkOutput({ head });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(message);
  });

  it("rejects a sitemap that omits an indexable page", async () => {
    const result = await checkOutput({ sitemap: "https://underpressured.app/missing/" });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("canonical URL is missing from the sitemap");
  });

  it("rejects llms.txt URLs with a trailing slash under format: file", async () => {
    const result = await checkOutput({
      sitemap: ["https://underpressured.app/", "https://underpressured.app/compare"],
      extraFiles: {
        "compare.html":
          '<html><head><title>Compare</title><meta name="description" content="Compare"><link rel="canonical" href="https://underpressured.app/compare"></head><body><h1>Compare</h1></body></html>',
        "llms.txt": "- [Comparison](https://underpressured.app/compare/)",
      },
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("llms.txt URL has a trailing slash");
  });

  it("accepts llms.txt when every URL resolves without a trailing slash", async () => {
    const result = await checkOutput({
      sitemap: ["https://underpressured.app/", "https://underpressured.app/compare"],
      extraFiles: {
        "compare.html":
          '<html><head><title>Compare</title><meta name="description" content="Compare"><link rel="canonical" href="https://underpressured.app/compare"></head><body><h1>Compare</h1></body></html>',
        "llms.txt":
          "- [Home](https://underpressured.app/)\n- [Comparison](https://underpressured.app/compare)",
      },
    });
    expect(result.status).toBe(0);
  });

  const spanishHome = (body: string) =>
    `<html><head><title>Inicio</title><meta name="description" content="Inicio"><link rel="canonical" href="https://underpressured.app/es"></head><body>${body}</body></html>`;

  it("rejects a link to another language without hreflang", async () => {
    const result = await checkOutput({
      sitemap: ["https://underpressured.app/", "https://underpressured.app/es"],
      extraFiles: { "es.html": spanishHome('<a href="/">Home</a>') },
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("es.html: link leaves the page language without hreflang: /");
  });

  it("accepts language switcher links and alternates that carry hreflang", async () => {
    const result = await checkOutput({
      head: '<link rel="canonical" href="https://underpressured.app/"><link rel="alternate" hreflang="es-ES" href="https://underpressured.app/es">',
      sitemap: ["https://underpressured.app/", "https://underpressured.app/es"],
      extraFiles: { "es.html": spanishHome('<a href="/" hreflang="en-US">English</a>') },
    });
    expect(result.status).toBe(0);
  });

  it("rejects an alternate that has no built page", async () => {
    const result = await checkOutput({
      head: '<link rel="canonical" href="https://underpressured.app/"><link rel="alternate" hreflang="es-ES" href="https://underpressured.app/es">',
    });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(
      "internal link has no built page: https://underpressured.app/es",
    );
  });
});
