import { describe, expect, it } from "vitest";

import type { Table } from "../../shared/types/table";
import { caveats, intro, sections, setup, stats, tools } from "./content";
import { libraries, linkify } from "./links";

const cells = (table: Table) => [table.caption, ...table.rows.flatMap((row) => row.slice(1))];

// Every string the page renders through Text, in page order.
const texts = [
  intro,
  ...stats.map((stat) => stat.label),
  ...setup.map((item) => item.text),
  ...sections.flatMap((section) => [
    section.lead,
    section.verdict,
    ...(section.chart ? [section.chart.title, section.chart.note] : []),
    ...cells(section.table),
    ...section.notes,
  ]),
  ...cells(tools),
  ...caveats,
];

const mentions = (text: string, name: string) =>
  new RegExp(`(^|[^\\w[])${name}(?![\\w\\]])`).test(text);

describe("library links", () => {
  it("knows every marked name", () => {
    for (const text of texts) expect(() => linkify(text)).not.toThrow();
  });

  it.each(Object.keys(libraries))("links %s exactly once, at its first mention", (name) => {
    const linked = texts.filter((text) => text.includes(`[${name}]`));
    expect(linked).toHaveLength(1);

    const first = texts.find((text) => text.includes(`[${name}]`) || mentions(text, name));
    expect(first).toContain(`[${name}]`);
  });
});

describe("linkify", () => {
  it.each(["", "Plain text", "Unicode: café & <text>"])("preserves unmarked text: %s", (text) => {
    expect(linkify(text)).toEqual([{ text }]);
  });

  it("preserves text around adjacent marked libraries", () => {
    expect(linkify("Before [jpegli][oxipng] after")).toEqual([
      { text: "Before " },
      { text: "jpegli", href: libraries.jpegli },
      { text: "" },
      { text: "oxipng", href: libraries.oxipng },
      { text: " after" },
    ]);
  });

  it.each(["[unknown]", "[]"])("rejects unknown library markers: %s", (text) => {
    expect(() => linkify(text)).toThrow("No link for");
  });

  it("rejects an unclosed marker", () => {
    expect(() => linkify("Before [jpegli")).toThrow("Unclosed [");
  });
});
