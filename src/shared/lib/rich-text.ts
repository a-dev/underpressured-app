import { referenceLinks } from "../config/links";

export type RichSegment =
  | { type: "text"; text: string }
  | { type: "link"; text: string; href: string; external: boolean }
  | { type: "code"; text: string }
  | { type: "kbd"; text: string }
  | { type: "strong"; text: string };

type ParsedToken = {
  segment: RichSegment;
  nextIndex: number;
};

const ALLOWED_HREF_PREFIXES = ["/", "#", "mailto:", "https://"] as const;

function isAllowedHref(href: string): boolean {
  if (href.startsWith("//")) return false;
  if (href === "#" || href === "mailto:" || href === "https://") return false;
  return ALLOWED_HREF_PREFIXES.some((prefix) => href.startsWith(prefix));
}

function isHtmlTagStart(text: string, index: number): boolean {
  const next = text.charCodeAt(index + 1);
  if (Number.isNaN(next)) return false;
  const isUpper = next >= 65 && next <= 90;
  const isLower = next >= 97 && next <= 122;
  const isSlash = next === 47;
  return isUpper || isLower || isSlash;
}

function hasHtmlTag(text: string): boolean {
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === "<" && isHtmlTagStart(text, i)) {
      return true;
    }
  }
  return false;
}

function parseBracketToken(text: string, start: number): ParsedToken {
  const closeBracket = text.indexOf("]", start + 1);
  if (closeBracket === -1) {
    throw new Error(`Unclosed [ in "${text}"`);
  }

  const label = text.slice(start + 1, closeBracket);
  if (label.length === 0) {
    throw new Error(`Empty [] in "${text}"`);
  }

  if (text[closeBracket + 1] === "(") {
    const closeParen = text.indexOf(")", closeBracket + 2);
    if (closeParen === -1) {
      throw new Error(`Unclosed ( in "${text}"`);
    }
    const href = text.slice(closeBracket + 2, closeParen);
    if (!isAllowedHref(href)) {
      throw new Error(`Unsupported link href "${href}" in "${text}"`);
    }
    return {
      segment: {
        type: "link",
        text: label,
        href,
        external: href.startsWith("https://"),
      },
      nextIndex: closeParen + 1,
    };
  }

  if (!Object.hasOwn(referenceLinks, label)) {
    throw new Error(`Unknown reference link [${label}] in "${text}"`);
  }
  const href = referenceLinks[label];
  return {
    segment: {
      type: "link",
      text: label,
      href,
      external: href.startsWith("https://"),
    },
    nextIndex: closeBracket + 1,
  };
}

function parseDelimitedToken(
  text: string,
  start: number,
  delimiter: "`" | "**",
  type: "code" | "strong",
): ParsedToken {
  const contentStart = start + delimiter.length;
  const closeIndex = text.indexOf(delimiter, contentStart);
  if (closeIndex === -1) {
    throw new Error(`Unclosed ${delimiter} in "${text}"`);
  }

  const content = text.slice(contentStart, closeIndex);
  if (content.length === 0) {
    throw new Error(`Empty ${delimiter}${delimiter} in "${text}"`);
  }

  return {
    segment: { type, text: content },
    nextIndex: closeIndex + delimiter.length,
  };
}

function parseKbdToken(text: string, start: number): ParsedToken {
  const openTag = "<kbd>";
  const closeTag = "</kbd>";
  const contentStart = start + openTag.length;
  const closeIndex = text.indexOf(closeTag, contentStart);
  if (closeIndex === -1) {
    throw new Error(`Unclosed <kbd> in "${text}"`);
  }

  const content = text.slice(contentStart, closeIndex);
  if (content.length === 0) {
    throw new Error(`Empty <kbd></kbd> in "${text}"`);
  }
  if (hasHtmlTag(content)) {
    throw new Error(`Disallowed HTML tag inside <kbd> in "${text}"`);
  }

  return {
    segment: { type: "kbd", text: content },
    nextIndex: closeIndex + closeTag.length,
  };
}

function parseTokenAt(text: string, index: number): ParsedToken | undefined {
  const ch = text[index];
  if (ch === "[") return parseBracketToken(text, index);
  if (ch === "`") return parseDelimitedToken(text, index, "`", "code");
  if (ch === "*" && text[index + 1] === "*") {
    return parseDelimitedToken(text, index, "**", "strong");
  }
  if (ch === "<") {
    if (text.startsWith("<kbd>", index)) {
      return parseKbdToken(text, index);
    }
    if (isHtmlTagStart(text, index)) {
      throw new Error(`Disallowed HTML tag in "${text}"`);
    }
  }
  return undefined;
}

export function parseRichText(text: string): RichSegment[] {
  const segments: RichSegment[] = [];
  let index = 0;
  let plainStart = 0;

  while (index < text.length) {
    const token = parseTokenAt(text, index);
    if (token) {
      if (index > plainStart) {
        segments.push({ type: "text", text: text.slice(plainStart, index) });
      }
      segments.push(token.segment);
      index = token.nextIndex;
      plainStart = index;
    } else {
      index += 1;
    }
  }

  if (index > plainStart) {
    segments.push({ type: "text", text: text.slice(plainStart, index) });
  }

  return segments;
}

export function toPlainText(text: string): string {
  return parseRichText(text)
    .map((segment) => segment.text)
    .join("");
}
