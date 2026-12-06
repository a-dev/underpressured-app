import { getImage } from "astro:assets";

import { screenshot, type ScreenshotName } from "../../components/screenshots";
import { siteLanguages, type Lang } from "../config/locale";
import { siteConfig } from "../config/site";
import type { Table } from "../types/table";
import { localizePath, pagePath, stripLang } from "./i18n";
import { markdownPath } from "./markdown-path";
import { parseRichText } from "./rich-text";

/** Unprefixed paths of every page that has a Markdown twin. */
export const markdownPages = [
  "/",
  "/compare",
  "/benchmarks",
  "/help",
  "/support",
  "/privacy",
] as const;

export type MarkdownPage = (typeof markdownPages)[number];

function isMarkdownPage(path: string): path is MarkdownPage {
  return (markdownPages as readonly string[]).includes(path);
}

/** Absolute URL of a page's Markdown twin, for example `https://underpressured.app/de/help.md`. */
export function markdownUrl(page: MarkdownPage, lang: Lang): string {
  return new URL(markdownPath(localizePath(page, lang)), siteConfig.origin).href;
}

/** One Markdown document for one page in one language. Links resolve against `page`. */
export class MarkdownDoc {
  readonly #blocks: string[] = [];

  constructor(
    readonly lang: Lang,
    readonly page: MarkdownPage,
  ) {}

  /**
   * Rewrites a site href to an absolute URL, pointing pages at their `.md` twins. Links with a
   * fragment go to the HTML page, because the twins carry no matching anchors.
   */
  href(href: string): string {
    if (!href.startsWith("/") && !href.startsWith("#")) return href;
    const absolute = href.startsWith("#") ? `${this.page}${href}` : href;
    const [path = "", fragment] = absolute.split("#");
    const target = stripLang(pagePath(path));
    if (fragment === undefined && isMarkdownPage(target)) return markdownUrl(target, this.lang);
    return new URL(localizePath(absolute, this.lang), siteConfig.origin).href;
  }

  /** Converts the site's rich-text syntax to Markdown with absolute links. */
  inline(text: string): string {
    return parseRichText(text)
      .map((segment) => {
        switch (segment.type) {
          case "link":
            return `[${segment.text}](${this.href(segment.href)})`;
          case "code":
            return `\`${segment.text}\``;
          case "kbd":
            return `<kbd>${segment.text}</kbd>`;
          case "strong":
            return `**${segment.text}**`;
          case "text":
            return segment.text;
        }
      })
      .join("");
  }

  heading(level: 1 | 2 | 3 | 4, text: string): this {
    return this.raw(`${"#".repeat(level)} ${text}`);
  }

  paragraph(text: string): this {
    return this.raw(this.inline(text));
  }

  link(text: string, href: string): this {
    return this.raw(`[${text}](${this.href(href)})`);
  }

  list(items: readonly string[]): this {
    return this.raw(items.map((item) => `- ${this.inline(item)}`).join("\n"));
  }

  quote(lines: readonly string[]): this {
    return this.raw(lines.map((line) => `> ${this.inline(line)}`).join("\n>\n"));
  }

  table({ caption, columns, rows }: Table): this {
    const cell = (text: string) => this.inline(text).replaceAll("|", "\\|");
    const line = (cells: readonly string[]) => `| ${cells.map(cell).join(" | ")} |`;
    return this.paragraph(caption).raw(
      [line(columns), `| ${columns.map(() => "---").join(" | ")} |`, ...rows.map(line)].join("\n"),
    );
  }

  /** Embeds the light screenshot, encoded at the same width the page offers. */
  async screenshot(name: ScreenshotName, alt: string): Promise<this> {
    const image = await getImage({
      src: screenshot(siteLanguages[this.lang].locale, name),
      width: 1320,
      format: "webp",
    });
    return this.raw(
      `![${alt.replaceAll("]", "\\]")}](${new URL(image.src, siteConfig.origin).href})`,
    );
  }

  raw(markdown: string): this {
    this.#blocks.push(markdown);
    return this;
  }

  toString(): string {
    return `${this.#blocks.join("\n\n")}\n`;
  }
}
