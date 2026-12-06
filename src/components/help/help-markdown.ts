import type { Lang } from "../../shared/config/locale";
import { MarkdownDoc } from "../../shared/lib/markdown";
import { helpContent } from "./content";

/** Mirrors `pages/[...lang]/help.astro` and `help-blocks.astro`. */
export async function helpMarkdown(lang: Lang): Promise<string> {
  const { intro, sections } = helpContent(lang);
  const doc = new MarkdownDoc(lang, "/help");

  doc.heading(1, intro.title).link(intro.whatsNew.text, intro.whatsNew.href);
  for (const section of sections) {
    doc.heading(2, section.title);
    for (const block of section.blocks) {
      switch (block.type) {
        case "p":
          doc.paragraph(block.text);
          break;
        case "h3":
          doc.heading(3, block.text);
          break;
        case "list":
          doc.list(block.items);
          break;
        case "table":
          doc.table(block.table);
          break;
        case "shot":
          await doc.screenshot(block.name, block.alt);
          break;
        case "pendingScreenshot":
          doc.quote([`${intro.pendingScreenshot} \`${block.file}\``, block.caption]);
          break;
      }
    }
  }
  return doc.toString();
}
