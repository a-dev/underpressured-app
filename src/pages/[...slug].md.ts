import type { APIRoute, GetStaticPaths } from "astro";

import { pageMarkdown } from "../components/site/site-markdown";
import { langs, type Lang } from "../shared/config/locale";
import { localizePath } from "../shared/lib/i18n";
import { markdownPages, type MarkdownPage } from "../shared/lib/markdown";
import { markdownPath } from "../shared/lib/markdown-path";

/** `/index.md`, `/help.md`, `/de.md`, `/de/help.md`, and so on. */
export const getStaticPaths = (() =>
  langs.flatMap((lang) =>
    markdownPages.map((page) => ({
      params: { slug: markdownPath(localizePath(page, lang)).slice(1, -".md".length) },
      props: { lang, page },
    })),
  )) satisfies GetStaticPaths;

type Props = { lang: Lang; page: MarkdownPage };

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(await pageMarkdown[props.page](props.lang), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
