import { siteConfig } from "../src/shared/config/site";
import { pagePath } from "../src/shared/lib/i18n";
import { markdownPath, pagePathForMarkdown } from "../src/shared/lib/markdown-path";
import { negotiate } from "./negotiate";

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

const MARKDOWN_TYPE = "text/markdown; charset=utf-8";
const CANONICAL_HOST = new URL(siteConfig.origin).host;

const markdownNotFound = `# Not found

There is no Markdown page at this address. See [the site index](${siteConfig.origin}/llms.txt).
`;

function withHeaders(response: Response, headers: Record<string, string>): Response {
  const copy = new Response(response.body, response);
  for (const [name, value] of Object.entries(headers)) copy.headers.set(name, value);
  return copy;
}

/** Serves a built `.md` file, or a Markdown 404 that points agents back to `/llms.txt`. */
function markdownResponse(asset: Response, markdownPathname: string): Response {
  if (asset.status === 404) {
    return new Response(markdownNotFound, {
      status: 404,
      headers: { "Content-Type": MARKDOWN_TYPE, Vary: "Accept" },
    });
  }
  const page = pagePathForMarkdown(markdownPathname);
  return withHeaders(asset, {
    "Content-Type": MARKDOWN_TYPE,
    Vary: "Accept",
    Link: `<${siteConfig.origin}${page}>; rel="canonical", <${page}>; rel="alternate"; type="text/html"`,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;
    const readable = request.method === "GET" || request.method === "HEAD";

    if (!readable) return env.ASSETS.fetch(request);

    const page = pagePath(pathname);
    if (url.host === `www.${CANONICAL_HOST}` || page !== pathname) {
      if (url.host === `www.${CANONICAL_HOST}`) url.host = CANONICAL_HOST;
      url.pathname = page;
      return Response.redirect(url.href, 301);
    }

    if (pathname.endsWith(".md"))
      return markdownResponse(await env.ASSETS.fetch(request), pathname);
    if (pathname === "/llms.txt" || pathname === "/llms-full.txt") {
      return withHeaders(await env.ASSETS.fetch(request), { "Content-Type": MARKDOWN_TYPE });
    }
    if (pathname.slice(pathname.lastIndexOf("/")).includes(".")) return env.ASSETS.fetch(request);

    const representation = negotiate(request.headers.get("Accept"));

    if (representation === "none") {
      return new Response("Not Acceptable. Pages are available as text/html and text/markdown.\n", {
        status: 406,
        headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "Accept" },
      });
    }

    if (representation === "markdown") {
      const markdownUrl = new URL(markdownPath(page), url);
      const asset = await env.ASSETS.fetch(new Request(markdownUrl, request));
      return markdownResponse(asset, markdownUrl.pathname);
    }

    const html = await env.ASSETS.fetch(request);
    const isPage = html.status === 200 && html.headers.get("Content-Type")?.startsWith("text/html");
    return withHeaders(html, {
      Vary: "Accept",
      ...(isPage ? { Link: `<${markdownPath(page)}>; rel="alternate"; type="text/markdown"` } : {}),
    });
  },
};
