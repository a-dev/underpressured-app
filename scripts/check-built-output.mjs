import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { defaultLang, langs } from "../src/shared/config/locale.ts";

const outputDirectory = path.resolve(process.argv[2] ?? "dist");
const siteOrigin = "https://underpressured.app";
const errors = [];

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const entryPath = path.join(directory, entry.name);
      return entry.isDirectory() ? filesUnder(entryPath) : [entryPath];
    }),
  );
  return nested.flat();
}

function attributes(tag) {
  const result = new Map();
  const pattern = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  for (const match of tag.matchAll(pattern)) {
    if (match[1].toLowerCase() !== "<") {
      result.set(match[1].toLowerCase(), match[2] ?? match[3] ?? match[4] ?? "");
    }
  }
  return result;
}

function decoded(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function pageBase(file) {
  const relativePath = path.relative(outputDirectory, file).replace(/index\.html$/, "");
  return `${siteOrigin}/${relativePath}`;
}

function urlPathForPage(file) {
  const relativePath = path.relative(outputDirectory, file).replace(/(index)?\.html$/, "");
  return `/${relativePath.replace(/\/$/, "")}`;
}

function langOfPage(file) {
  const [first] = path
    .relative(outputDirectory, file)
    .replace(/\.html$/, "")
    .split(path.sep);
  return langs.find((lang) => lang !== defaultLang && lang === first) ?? defaultLang;
}

function fail(file, message) {
  errors.push(`${path.relative(outputDirectory, file)}: ${message}`);
}

function htmlFileForUrl(url) {
  const pathname = decodeURIComponent(url.pathname);
  const relativePath = pathname.replace(/^\/+/, "");
  const candidates = pathname.endsWith("/")
    ? [path.join(outputDirectory, relativePath, "index.html")]
    : [
        path.join(outputDirectory, relativePath),
        path.join(outputDirectory, `${relativePath}.html`),
        path.join(outputDirectory, relativePath, "index.html"),
      ];
  return candidates.find((candidate) => htmlFiles.has(candidate));
}

/** A built non-HTML file, such as `/llms.txt` or `/help.md`, served at exactly this path. */
function builtFileForUrl(url) {
  const target = path.resolve(
    outputDirectory,
    decodeURIComponent(url.pathname).replace(/^\/+/, ""),
  );
  return target.startsWith(`${outputDirectory}${path.sep}`) && allFiles.includes(target)
    ? target
    : undefined;
}

/** `/` → `index.md`, `/de/help` → `de/help.md`, matching `src/shared/lib/markdown-path.ts`. */
function markdownFileForPage(file) {
  const urlPath = urlPathForPage(file);
  return path.join(outputDirectory, urlPath === "/" ? "index.md" : `${urlPath.slice(1)}.md`);
}

/** Heading texts in document order, tags replaced by spaces and whitespace collapsed. */
function htmlHeadings(html) {
  const start = html.indexOf("<main");
  const main = start === -1 ? "" : html.slice(start, html.indexOf("</main>", start));
  return [...main.matchAll(/<h[1-6]\b[^>]*>(.*?)<\/h[1-6]>/gis)].map((match) =>
    decoded(textOf(match[1])).split(/\s/).filter(Boolean).join(" "),
  );
}

function textOf(html) {
  return html
    .split("<")
    .map((piece, index) => (index === 0 ? piece : piece.slice(piece.indexOf(">") + 1)))
    .join(" ");
}

function markdownHeadings(markdown) {
  return [...markdown.matchAll(/^#{1,6} (.+)$/gm)].map((match) =>
    match[1].replace(/\s+/g, " ").trim(),
  );
}

let allFiles;
try {
  allFiles = await filesUnder(outputDirectory);
} catch (error) {
  console.error(`Cannot read build output at ${outputDirectory}: ${error.message}`);
  process.exit(1);
}

const htmlFiles = new Set(allFiles.filter((file) => file.endsWith(".html")));
const idsByFile = new Map();
const htmlByFile = new Map();
const noindexPages = new Set();
const internalLinks = [];
const localAssetReferences = [];
const sitemapFiles = allFiles.filter((file) => /sitemap(?:-[\w-]+)?\.xml$/.test(file));

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  htmlByFile.set(file, html);
  const ids = new Set();
  const elements = html.match(/<[a-z](?:"[^"]*"|'[^']*'|[^>"'])*>/gi) ?? [];
  const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/gi)];
  const descriptions = elements
    .map((tag) => ({ tag, attrs: attributes(tag) }))
    .filter(
      ({ tag, attrs }) =>
        /^<meta\b/i.test(tag) && attrs.get("name")?.toLowerCase() === "description",
    );
  const canonicals = elements.filter((tag) => {
    const attrs = attributes(tag);
    return (
      /^<link\b/i.test(tag) && attrs.get("rel")?.toLowerCase().split(/\s+/).includes("canonical")
    );
  });
  const robots = elements
    .filter((tag) => /^<meta\b/i.test(tag))
    .map(attributes)
    .find((attrs) => attrs.get("name")?.toLowerCase() === "robots");
  const isNotFound = robots?.get("content")?.toLowerCase().includes("noindex") ?? false;
  if (isNotFound) noindexPages.add(file);

  if (!isNotFound) {
    if (titles.length !== 1 || !titles[0][1].trim())
      fail(file, `expected one non-empty title, found ${titles.length}`);
    if (descriptions.length !== 1 || !descriptions[0].attrs.get("content")?.trim())
      fail(file, `expected one non-empty meta description, found ${descriptions.length}`);
    if (canonicals.length !== 1)
      fail(file, `expected one canonical link, found ${canonicals.length}`);
    if (canonicals.length === 1) {
      const canonicalHref = decoded(attributes(canonicals[0]).get("href") ?? "");
      const canonicalUrl = new URL(canonicalHref, siteOrigin);
      const expectedPath = urlPathForPage(file);
      if (
        !/^https:\/\//i.test(canonicalHref) ||
        canonicalUrl.origin !== siteOrigin ||
        canonicalUrl.pathname !== expectedPath ||
        canonicalUrl.search ||
        canonicalUrl.hash
      ) {
        fail(
          file,
          `canonical URL does not match this page without query or fragment: ${canonicalUrl.href}`,
        );
      }
    }
  } else if (canonicals.length > 0) {
    fail(file, "noindex page must not declare a canonical URL");
  }

  for (const tag of elements) {
    const attrs = attributes(tag);
    const id = attrs.get("id");
    if (id) {
      if (ids.has(id)) fail(file, `duplicate id "${id}"`);
      ids.add(id);
    }
    for (const [attribute, value] of attrs) {
      if (!["href", "src", "poster", "srcset"].includes(attribute) || !value) continue;
      if (attribute === "srcset") {
        for (const candidate of value.split(","))
          localAssetReferences.push({ file, value: candidate.trim().split(/\s+/)[0] });
      } else if (
        ["src", "poster"].includes(attribute) ||
        (attribute === "href" && attrs.has("download")) ||
        (attribute === "href" && /^<(?:link|use|image|source)\b/i.test(tag))
      ) {
        const rel = attrs.get("rel")?.toLowerCase() ?? "";
        if (/^<link\b/i.test(tag) && rel.includes("canonical")) continue;
        if (/^<link\b/i.test(tag) && rel.includes("alternate") && attrs.has("hreflang")) {
          internalLinks.push({ file, value, crossLanguage: true });
          continue;
        }
        localAssetReferences.push({ file, value });
      } else {
        internalLinks.push({ file, value, crossLanguage: attrs.has("hreflang") });
      }
    }
    const imageMetadata = `${attrs.get("property") ?? ""} ${attrs.get("name") ?? ""}`
      .toLowerCase()
      .split(/\s+/);
    if (
      /^<meta\b/i.test(tag) &&
      imageMetadata.some((name) => name === "og:image" || name === "twitter:image") &&
      attrs.has("content")
    ) {
      localAssetReferences.push({ file, value: attrs.get("content") });
    }
  }
  idsByFile.set(file, ids);
}

function validateFragment(sourceFile, target, url, rawHref) {
  if (!url.hash) return;
  let fragment;
  try {
    fragment = decodeURIComponent(url.hash.slice(1));
  } catch {
    fail(sourceFile, `invalid fragment encoding in "${rawHref}"`);
    return;
  }
  if (!idsByFile.get(target)?.has(fragment))
    fail(
      sourceFile,
      `fragment target "${fragment}" does not exist in ${path.relative(outputDirectory, target)}`,
    );
}

for (const { file, value, crossLanguage } of internalLinks) {
  const href = decoded(value.trim());
  if (!href) continue;
  let url;
  try {
    url = new URL(href, pageBase(file));
  } catch {
    fail(file, `invalid link URL "${href}"`);
    continue;
  }
  if (url.origin !== siteOrigin) continue;
  const target = htmlFileForUrl(url);
  if (!target) {
    if (!builtFileForUrl(url)) fail(file, `internal link has no built page: ${href}`);
    continue;
  }
  if (!crossLanguage && langOfPage(target) !== langOfPage(file))
    fail(file, `link leaves the page language without hreflang: ${href}`);
  validateFragment(file, target, url, href);
}

for (const { file, value } of localAssetReferences) {
  const reference = decoded(value.trim());
  if (!reference || reference.startsWith("#")) continue;
  const url = new URL(reference, pageBase(file));
  if (url.origin !== siteOrigin) continue;
  const assetPath = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const target = path.resolve(outputDirectory, assetPath);
  if (!target.startsWith(`${outputDirectory}${path.sep}`) || !allFiles.includes(target))
    fail(file, `local asset does not exist: ${reference}`);
}

for (const file of allFiles.filter((entry) => entry.endsWith(".css"))) {
  const css = await readFile(file, "utf8");
  for (const match of css.matchAll(/url\(([^)]*)\)/gi)) {
    const reference = match[1].trim().replace(/^['"]|['"]$/g, "");
    if (!reference || /^(?:data:|#)/i.test(reference)) continue;
    const url = new URL(reference, `${siteOrigin}/${path.relative(outputDirectory, file)}`);
    if (url.origin !== siteOrigin) continue;
    const target = path.resolve(
      outputDirectory,
      decodeURIComponent(url.pathname).replace(/^\/+/, ""),
    );
    if (!target.startsWith(`${outputDirectory}${path.sep}`) || !allFiles.includes(target))
      fail(file, `local CSS asset does not exist: ${reference}`);
  }
}

if (sitemapFiles.length === 0) {
  errors.push("no sitemap XML file found in build output");
} else {
  const pageUrls = new Set();
  const pendingSitemaps = [...sitemapFiles];
  const visitedSitemaps = new Set();
  while (pendingSitemaps.length) {
    const sitemapFile = pendingSitemaps.pop();
    if (visitedSitemaps.has(sitemapFile)) continue;
    visitedSitemaps.add(sitemapFile);
    const xml = await readFile(sitemapFile, "utf8");
    for (const [, rawUrl] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
      const url = new URL(decoded(rawUrl.trim()));
      if (url.origin !== siteOrigin) {
        fail(sitemapFile, `sitemap URL uses unexpected origin: ${url.href}`);
        continue;
      }
      if (url.pathname.endsWith(".xml")) {
        const childFile = path.resolve(
          outputDirectory,
          decodeURIComponent(url.pathname).replace(/^\/+/, ""),
        );
        if (!childFile.startsWith(`${outputDirectory}${path.sep}`) || !allFiles.includes(childFile))
          fail(sitemapFile, `nested sitemap does not exist: ${url.href}`);
        else pendingSitemaps.push(childFile);
        continue;
      }
      const target = htmlFileForUrl(url);
      if (!target) fail(sitemapFile, `sitemap URL has no built page: ${url.href}`);
      else if (noindexPages.has(target))
        fail(sitemapFile, `noindex page is included in sitemap: ${url.href}`);
      if (url.pathname !== "/" && url.pathname.endsWith("/"))
        fail(sitemapFile, `sitemap URL has a trailing slash: ${url.href}`);
      pageUrls.add(url.href);
    }
  }
  for (const file of htmlFiles) {
    if (noindexPages.has(file)) continue;
    const canonicalTag = (
      htmlByFile.get(file).match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i) ?? []
    )[0];
    if (!canonicalTag) continue;
    const canonical = new URL(decoded(attributes(canonicalTag).get("href") ?? ""), siteOrigin);
    if (!pageUrls.has(canonical.href))
      fail(file, `canonical URL is missing from the sitemap: ${canonical.href}`);
  }
}

for (const file of htmlFiles) {
  if (noindexPages.has(file)) continue;
  const markdownFile = markdownFileForPage(file);
  if (!allFiles.includes(markdownFile)) {
    fail(file, `page has no Markdown twin at ${path.relative(outputDirectory, markdownFile)}`);
    continue;
  }
  const markdown = await readFile(markdownFile, "utf8");
  if (!markdown.trim()) fail(markdownFile, "Markdown twin is empty");
  const markdownHref = `/${path.relative(outputDirectory, markdownFile).split(path.sep).join("/")}`;
  const alternates = (htmlByFile.get(file).match(/<link\b[^>]*>/gi) ?? [])
    .map(attributes)
    .filter((attrs) => attrs.get("type") === "text/markdown");
  if (alternates.length !== 1 || alternates[0].get("href") !== markdownHref)
    fail(file, `expected one <link rel="alternate" type="text/markdown" href="${markdownHref}">`);
  const expected = htmlHeadings(htmlByFile.get(file));
  const actual = markdownHeadings(markdown);
  const mismatch = expected.findIndex((heading, index) => heading !== actual[index]);
  if (mismatch !== -1 || expected.length !== actual.length) {
    const index = mismatch === -1 ? Math.min(expected.length, actual.length) : mismatch;
    fail(
      markdownFile,
      `headings drift from the HTML page at #${index + 1}: HTML "${expected[index] ?? "(none)"}", Markdown "${actual[index] ?? "(none)"}"`,
    );
  }
}

const agentFiles = allFiles.filter(
  (file) =>
    file.endsWith(".md") ||
    ["llms.txt", "llms-full.txt"].includes(path.relative(outputDirectory, file)),
);
for (const file of agentFiles) {
  const text = await readFile(file, "utf8");
  for (const [, href] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (!/^(?:https:\/\/|mailto:)/.test(href)) fail(file, `Markdown link is not absolute: ${href}`);
  }
  for (const [rawUrl] of text.matchAll(/https:\/\/underpressured\.app[^\s)\]>'"`]*/gi)) {
    let end = rawUrl.length;
    while (end > 0 && ".,:;!?".includes(rawUrl[end - 1])) end -= 1;
    const cleaned = rawUrl.slice(0, end);
    let url;
    try {
      url = new URL(cleaned);
    } catch {
      fail(file, `invalid URL "${cleaned}"`);
      continue;
    }
    if (url.pathname !== "/" && url.pathname.endsWith("/"))
      fail(file, `URL has a trailing slash: ${url.href}`);
    if (/\.(?:md|txt)$/.test(url.pathname)) {
      const built = builtFileForUrl(url);
      if (!built) fail(file, `URL has no built file: ${url.href}`);
      else if (built === file) fail(file, `Markdown file links to itself: ${url.href}`);
      continue;
    }
    const target = htmlFileForUrl(url);
    if (target) {
      if (noindexPages.has(target)) fail(file, `URL points to a noindex page: ${url.href}`);
      validateFragment(file, target, url, url.href);
    } else if (!builtFileForUrl(url)) {
      fail(file, `URL has no built page: ${url.href}`);
    }
  }
}

if (errors.length) {
  console.error(
    `Built output check failed with ${errors.length} issue${errors.length === 1 ? "" : "s"}:`,
  );
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Built output check passed: ${htmlFiles.size} pages, ${sitemapFiles.length} sitemap file(s), ${agentFiles.length} Markdown and llms files, local references and fragments resolved.`,
);
