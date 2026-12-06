import type { Lang } from "../../shared/config/locale";
import { MarkdownDoc } from "../../shared/lib/markdown";
import { homeContent } from "./content";

/** Mirrors `pages/[...lang]/index.astro`: hero, moves, formats, bands, panels, FAQ, outro. */
export async function homeMarkdown(lang: Lang): Promise<string> {
  const { bands, faq, formats, hero, links, moves, outro, privacy, whatsNew } = homeContent(lang);
  const doc = new MarkdownDoc(lang, "/");

  doc
    .heading(1, hero.titleLines.join(" "))
    .paragraph(hero.lead)
    .paragraph(hero.promise)
    .raw(`- [${hero.appStoreAlt}](${links.appStore})\n- [${hero.github}](${links.githubRelease})`)
    .raw([...hero.meta, `[${hero.whatsNew.text}](${doc.href(hero.whatsNew.href)})`].join(" · "));
  await doc.screenshot(hero.shot.name, hero.shot.alt);

  doc.heading(2, moves.title).paragraph(moves.lead);
  for (const step of moves.steps) {
    doc.heading(3, step.title).paragraph(step.text);
    await doc.screenshot(step.shot.name, step.shot.alt);
  }

  doc
    .heading(2, formats.titleLines.join(" "))
    .paragraph(formats.lead)
    .heading(3, formats.inputLabel)
    .list(formats.inputs.map((input) => input.name))
    .raw(formats.actions.join(" · "))
    .heading(3, formats.outputLabel);
  for (const output of formats.outputs) {
    doc
      .heading(4, output.name)
      .raw(`\`${output.codec}\``)
      .paragraph(output.text)
      .raw(`**${output.stat}** ${output.statText}`);
  }
  doc.paragraph(formats.unsupported).link(formats.measured.text, formats.measured.href);

  for (const band of bands) {
    doc.heading(2, band.title).paragraph(band.text).list(band.bullets);
    await doc.screenshot(band.shot.name, band.shot.alt);
    if ("extraShot" in band) await doc.screenshot(band.extraShot.name, band.extraShot.alt);
  }

  doc
    .heading(2, privacy.title)
    .paragraph(privacy.text)
    .raw(privacy.links.map((link) => `[${link.text}](${doc.href(link.href)})`).join(" · "))
    .heading(2, whatsNew.title)
    .list(whatsNew.items)
    .link(whatsNew.link.text, whatsNew.link.href)
    .heading(2, faq.title);
  for (const item of faq.items) doc.heading(3, item.question).paragraph(item.answer);

  doc.raw(typeof outro === "string" ? outro : `${outro.before}${outro.word}${outro.after}`);
  return doc.toString();
}
