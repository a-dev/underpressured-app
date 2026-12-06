import type { APIRoute } from "astro";

import { pageMarkdown } from "../components/site/site-markdown";
import { defaultLang } from "../shared/config/locale";
import { markdownPages, markdownUrl } from "../shared/lib/markdown";

/** Every English page's Markdown twin in one file, separated by rules and source URLs. */
export const GET: APIRoute = async () => {
  const pages = await Promise.all(
    markdownPages.map(
      async (page) =>
        `Source: ${markdownUrl(page, defaultLang)}\n\n${await pageMarkdown[page](defaultLang)}`,
    ),
  );
  return new Response(pages.join("\n---\n\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
