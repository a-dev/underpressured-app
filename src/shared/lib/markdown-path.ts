/** Maps a page path to its Markdown twin: `/` → `/index.md`, `/de/help` → `/de/help.md`. */
export function markdownPath(pagePath: string): string {
  return pagePath === "/" ? "/index.md" : `${pagePath}.md`;
}

/** Inverse of `markdownPath`: `/index.md` → `/`, `/de/help.md` → `/de/help`. */
export function pagePathForMarkdown(markdownPathname: string): string {
  if (markdownPathname === "/index.md") return "/";
  return markdownPathname.replace(/\.md$/, "");
}
