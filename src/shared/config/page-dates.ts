import { lastChecked } from "../../components/compare/content/en";
import { page as privacyPage } from "../../components/privacy/content/en";
import type { MarkdownPage } from "../lib/markdown";

/**
 * The date each page last changed in substance, as `YYYY-MM-DD`, for every language. Bump it when
 * facts, numbers, or instructions change, not for wording or translation fixes: Google trusts
 * `<lastmod>` only while it stays accurate. Feeds the sitemap, JSON-LD, and "Last updated" lines.
 */
export const pageUpdated = {
  "/": "2026-12-05",
  "/compare": lastChecked.iso,
  "/benchmarks": "2026-10-28",
  "/help": "2026-12-05",
  "/support": "2026-12-05",
  "/privacy": privacyPage.updated.iso,
} as const satisfies Record<MarkdownPage, string>;
