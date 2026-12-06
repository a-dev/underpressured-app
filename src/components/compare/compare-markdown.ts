import type { Lang } from "../../shared/config/locale";
import { MarkdownDoc } from "../../shared/lib/markdown";
import { compareContent } from "./content";

/** Mirrors `pages/[...lang]/compare.astro` and `compare-app.astro`. */
export function compareMarkdown(lang: Lang): string {
  const content = compareContent(lang);
  const { appLabels, faq, fit, intro, lastChecked, limits, note, page, table, tools } = content;
  const doc = new MarkdownDoc(lang, "/compare");

  doc.heading(1, content.title).heading(2, page.overview.title);
  for (const paragraph of intro) doc.paragraph(paragraph);
  doc
    .quote([note.disclosure, `${note.checkedLabel} ${lastChecked.label}. ${note.checkedFollowUp}`])
    .heading(2, page.features.title)
    .table(table);

  const apps = [
    ...tools.map((tool) => ({
      ...tool,
      link: { text: new URL(tool.url).hostname.replace(/^www\./, ""), href: tool.url },
    })),
    { ...content.underpressured, link: content.underpressuredLink },
  ];
  for (const app of apps) {
    doc
      .heading(2, app.name)
      .paragraph(app.summary)
      .heading(3, appLabels.goodAt)
      .list(app.good)
      .heading(3, appLabels.keepInMind)
      .list(app.mind)
      .link(app.link.text, app.link.href);
  }

  doc
    .heading(2, page.choice.title)
    .heading(3, page.fit.title)
    .paragraph(fit)
    .heading(3, page.limits.title)
    .list(limits)
    .heading(3, page.try.title)
    .paragraph(content.outro)
    .paragraph(content.tryDownload)
    .heading(2, page.faq.title);
  for (const item of faq) doc.heading(3, item.question).paragraph(item.answer);

  return doc.toString();
}
