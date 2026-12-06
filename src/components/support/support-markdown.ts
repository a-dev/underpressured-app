import type { Lang } from "../../shared/config/locale";
import { MarkdownDoc } from "../../shared/lib/markdown";
import { supportContent } from "./content";

/** Mirrors `pages/[...lang]/support.astro`. The form itself stays on the HTML page. */
export function supportMarkdown(lang: Lang): string {
  const { page } = supportContent(lang);
  const doc = new MarkdownDoc(lang, "/support");

  doc.heading(1, page.title).raw(`${page.lead} [${page.email.text}](${page.email.href}).`);
  for (const section of page.sections) doc.heading(2, section.title).paragraph(section.text);
  doc.paragraph(page.form.notice);
  return doc.toString();
}
