export type Representation = "html" | "markdown" | "none";

type MediaRange = { type: string; subtype: string; q: number };

function parseAccept(accept: string): MediaRange[] {
  return accept.split(",").flatMap((part) => {
    const [range = "", ...params] = part.split(";").map((piece) => piece.trim().toLowerCase());
    const [type, subtype] = range.split("/");
    if (!type || !subtype) return [];
    const qParam = params.find((param) => param.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    return [{ type, subtype, q: Number.isFinite(q) ? Math.min(Math.max(q, 0), 1) : 1 }];
  });
}

/** The q-value of the most specific range that matches, per RFC 9110 §12.5.1. */
function quality(ranges: readonly MediaRange[], type: string, subtype: string): number {
  const exact = ranges.find((range) => range.type === type && range.subtype === subtype);
  const partial = ranges.find((range) => range.type === type && range.subtype === "*");
  const any = ranges.find((range) => range.type === "*" && range.subtype === "*");
  return (exact ?? partial ?? any)?.q ?? 0;
}

/**
 * Picks HTML or Markdown from an `Accept` header by q-value. Markdown wins ties only when the client
 * names `text/markdown` itself, so `Accept: *\/*` from browsers keeps getting HTML.
 */
export function negotiate(accept: string | null): Representation {
  if (!accept?.trim()) return "html";
  const ranges = parseAccept(accept);
  const html = quality(ranges, "text", "html");
  const markdown = quality(ranges, "text", "markdown");
  const namesMarkdown = ranges.some(
    (range) => range.type === "text" && range.subtype === "markdown" && range.q > 0,
  );
  if (namesMarkdown && markdown >= html) return "markdown";
  if (html > 0) return "html";
  if (markdown > 0) return "markdown";
  return "none";
}
