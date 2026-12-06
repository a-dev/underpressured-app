import type { Lang } from "../../shared/config/locale";
import type { MarkdownPage } from "../../shared/lib/markdown";
import { benchmarksMarkdown } from "../benchmarks/benchmarks-markdown";
import { compareMarkdown } from "../compare/compare-markdown";
import { helpMarkdown } from "../help/help-markdown";
import { homeMarkdown } from "../home/home-markdown";
import { privacyMarkdown } from "../privacy/privacy-markdown";
import { supportMarkdown } from "../support/support-markdown";

/** Renders each page's Markdown twin from the same content modules as its HTML. */
export const pageMarkdown: Record<MarkdownPage, (lang: Lang) => string | Promise<string>> = {
  "/": homeMarkdown,
  "/compare": compareMarkdown,
  "/benchmarks": benchmarksMarkdown,
  "/help": helpMarkdown,
  "/support": supportMarkdown,
  "/privacy": privacyMarkdown,
};
