import type { Lang } from "../../shared/config/locale";
import { MarkdownDoc } from "../../shared/lib/markdown";
import { benchmarksContent } from "./content";

/** Mirrors `pages/[...lang]/benchmarks.astro`, `bench-section.astro`, and `bar-chart.astro`. */
export function benchmarksMarkdown(lang: Lang): string {
  const { caveats, intro, page, sections, setup, stats, tools } = benchmarksContent(lang);
  const doc = new MarkdownDoc(lang, "/benchmarks");

  doc
    .heading(1, page.title)
    .heading(2, page.overview.title)
    .paragraph(intro)
    .list(stats.map((stat) => `**${stat.value}** ${stat.label}`))
    .heading(2, page.setup.title)
    .list(setup.map((item) => `**${item.term}**: ${item.text}`));

  for (const section of sections) {
    doc
      .heading(2, section.title)
      .paragraph(section.lead)
      .paragraph(`**${page.resultLabel}** ${section.verdict}`);
    if (section.chart) {
      doc
        .paragraph(`**${section.chart.title}** ${section.chart.note}`)
        .list(section.chart.bars.map((bar) => `${bar.label}: ${bar.display}`));
    }
    doc.table(section.table).list(section.notes);
  }

  doc
    .heading(2, page.method.title)
    .table(tools)
    .list(caveats)
    .paragraph(page.unpublished)
    .paragraph(page.related);
  return doc.toString();
}
