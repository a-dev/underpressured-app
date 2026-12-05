import { describe, expect, it } from "vitest";

import { benchmarksContent } from "../../components/benchmarks/content";
import { compareContent } from "../../components/compare/content";
import { helpContent } from "../../components/help/content";
import { homeContent } from "../../components/home/content";
import { privacyContent } from "../../components/privacy/content";
import { benchmarkLibraryLinks, referenceLinks } from "../config/links";
import { langs, type Lang } from "../config/locale";
import type { Table } from "../types/table";
import { parseRichText, toPlainText } from "./rich-text";

const tableTexts = (table: Table) => [table.caption, ...table.rows.flat()];

function benchmarkTexts(lang: Lang) {
  const benchmarks = benchmarksContent(lang);
  return [
    benchmarks.intro,
    ...benchmarks.stats.map((stat) => stat.label),
    ...benchmarks.setup.map((item) => item.text),
    ...benchmarks.sections.flatMap((section) => [
      section.lead,
      section.verdict,
      ...(section.chart ? [section.chart.title, section.chart.note] : []),
      ...tableTexts(section.table),
      ...section.notes,
    ]),
    ...tableTexts(benchmarks.tools),
    ...benchmarks.caveats,
  ];
}

function helpTexts(lang: Lang) {
  return helpContent(lang).sections.flatMap((section) =>
    section.blocks.flatMap((block) => {
      switch (block.type) {
        case "p":
        case "h3":
          return [block.text];
        case "list":
          return [...block.items];
        case "table":
          return tableTexts(block.table);
        case "shot":
        case "pendingScreenshot":
          return [];
      }
    }),
  );
}

function allSiteTexts(lang: Lang) {
  const home = homeContent(lang);
  const compare = compareContent(lang);
  const privacy = privacyContent(lang);
  return [
    home.hero.lead,
    home.hero.promise,
    home.moves.lead,
    ...home.moves.steps.map((step) => step.text),
    home.formats.lead,
    ...home.formats.outputs.map((output) => output.text),
    home.formats.unsupported,
    ...home.bands.flatMap((band) => [band.text, ...band.bullets]),
    home.privacy.text,
    ...home.whatsNew.items,
    ...home.faq.items.map((item) => item.answer),
    ...compare.intro,
    compare.note.disclosure,
    compare.note.checkedFollowUp,
    ...tableTexts(compare.table),
    ...compare.tools.flatMap((tool) => [tool.summary, ...tool.good, ...tool.mind]),
    compare.underpressured.summary,
    ...compare.underpressured.good,
    ...compare.underpressured.mind,
    compare.fit,
    ...compare.limits,
    ...compare.faq.map((item) => item.answer),
    compare.outro,
    compare.tryDownload,
    ...benchmarkTexts(lang),
    benchmarksContent(lang).page.unpublished,
    ...helpTexts(lang),
    privacy.page.intro,
    ...privacy.sections.flatMap((section) => section.paragraphs),
  ];
}

const mentionsLibrary = (text: string, name: string) =>
  new RegExp(`(^|[^\\w[])${name}(?![\\w\\]])`).test(text);

describe("parseRichText", () => {
  it("returns an empty array for an empty string", () => {
    expect(parseRichText("")).toEqual([]);
  });

  it.each(["Plain text", "Unicode: café & <50 ms", "File > Open…"])(
    "preserves plain text: %s",
    (text) => {
      expect(parseRichText(text)).toEqual([{ type: "text", text }]);
    },
  );

  it("parses internal, fragment, mailto, and external explicit links", () => {
    expect(parseRichText("[compare](/compare)")).toEqual([
      { type: "link", text: "compare", href: "/compare", external: false },
    ]);
    expect(parseRichText("[where](#where-files-go)")).toEqual([
      { type: "link", text: "where", href: "#where-files-go", external: false },
    ]);
    expect(parseRichText("[email](mailto:support@underpressured.app)")).toEqual([
      {
        type: "link",
        text: "email",
        href: "mailto:support@underpressured.app",
        external: false,
      },
    ]);
    expect(parseRichText("[Web3Forms](https://web3forms.com/privacy)")).toEqual([
      {
        type: "link",
        text: "Web3Forms",
        href: "https://web3forms.com/privacy",
        external: true,
      },
    ]);
  });

  it("parses shorthand reference links from referenceLinks", () => {
    expect(parseRichText("Uses [jpegli] and [a-dev].")).toEqual([
      { type: "text", text: "Uses " },
      { type: "link", text: "jpegli", href: referenceLinks.jpegli, external: true },
      { type: "text", text: " and " },
      { type: "link", text: "a-dev", href: referenceLinks["a-dev"], external: true },
      { type: "text", text: "." },
    ]);
  });

  it("parses inline code, keyboard shortcuts, bold text, and mixed adjacent tokens", () => {
    expect(parseRichText("Save `photo.jpg`, press <kbd>⌘O</kbd>, or **Keep metadata**.")).toEqual([
      { type: "text", text: "Save " },
      { type: "code", text: "photo.jpg" },
      { type: "text", text: ", press " },
      { type: "kbd", text: "⌘O" },
      { type: "text", text: ", or " },
      { type: "strong", text: "Keep metadata" },
      { type: "text", text: "." },
    ]);

    expect(parseRichText("Before [jpegli][oxipng] after")).toEqual([
      { type: "text", text: "Before " },
      { type: "link", text: "jpegli", href: referenceLinks.jpegli, external: true },
      { type: "link", text: "oxipng", href: referenceLinks.oxipng, external: true },
      { type: "text", text: " after" },
    ]);
  });

  it.each([
    { input: "Before [jpegli", message: "Unclosed [" },
    { input: "See [label](/path", message: "Unclosed (" },
    { input: "Use `photo.jpg", message: "Unclosed `" },
    { input: "Use **bold", message: "Unclosed **" },
    { input: "Press <kbd>⌘O", message: "Unclosed <kbd>" },
    { input: "Empty []", message: "Empty []" },
    { input: "Empty ``", message: "Empty ``" },
    { input: "Empty ****", message: "Empty ****" },
    { input: "Empty <kbd></kbd>", message: "Empty <kbd></kbd>" },
    { input: "Unknown [UnknownLib]", message: "Unknown reference link [UnknownLib]" },
    { input: "Bad [link](http://example.com)", message: "Unsupported link href" },
    { input: "Bad [link](javascript:alert(1))", message: "Unsupported link href" },
    { input: "Bad [link](//example.com)", message: "Unsupported link href" },
    { input: 'Raw <a href="/x">x</a>', message: "Disallowed HTML tag" },
    { input: "Raw <em>hi</em>", message: "Disallowed HTML tag" },
    { input: "Raw <code>x</code>", message: "Disallowed HTML tag" },
    { input: "Nested <kbd><em>x</em></kbd>", message: "Disallowed HTML tag inside <kbd>" },
    { input: "Stray </a>", message: "Disallowed HTML tag" },
  ])("rejects invalid syntax ($message): $input", ({ input, message }) => {
    expect(() => parseRichText(input)).toThrow(message);
  });
});

describe("toPlainText", () => {
  it("joins all segment text values into plain human-readable text", () => {
    const input =
      "Press <kbd>⌘O</kbd>, see [Read the benchmarks](/benchmarks), and keep **Keep metadata** with `photo.jpg`.";
    expect(toPlainText(input)).toBe(
      "Press ⌘O, see Read the benchmarks, and keep Keep metadata with photo.jpg.",
    );
  });
});

describe.each(langs)("site-wide rich text content (%s)", (lang) => {
  it("parses every rich-text string across all routes without errors", () => {
    for (const text of allSiteTexts(lang)) {
      expect(() => parseRichText(text)).not.toThrow();
    }
  });

  it.each(Object.keys(benchmarkLibraryLinks))(
    "links benchmark library %s once at its first mention on /benchmarks",
    (name) => {
      const texts = benchmarkTexts(lang);
      const linked = texts.filter((text) => text.includes(`[${name}]`));
      expect(linked).toHaveLength(1);

      const first = texts.find((text) => text.includes(`[${name}]`) || mentionsLibrary(text, name));
      expect(first).toContain(`[${name}]`);
    },
  );
});
