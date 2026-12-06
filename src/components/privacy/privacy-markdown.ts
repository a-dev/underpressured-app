import type { Lang } from "../../shared/config/locale";
import { MarkdownDoc } from "../../shared/lib/markdown";
import { privacyContent } from "./content";

/** Mirrors `pages/[...lang]/privacy.astro`. */
export function privacyMarkdown(lang: Lang): string {
  const { page, sections } = privacyContent(lang);
  const doc = new MarkdownDoc(lang, "/privacy");

  doc.heading(1, page.title).raw(page.updated.label).paragraph(page.intro);
  for (const section of sections) {
    doc.heading(2, section.title);
    for (const paragraph of section.paragraphs) doc.paragraph(paragraph);
  }
  return doc.toString();
}
