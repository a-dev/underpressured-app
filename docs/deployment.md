# Deployment

The site is static. Wrangler uploads `dist/` to the `underpressured-app` Worker on Cloudflare. The Worker serves `https://underpressured.app`. `wrangler.jsonc` holds the config.

## Worker and Markdown for agents

`worker/index.ts` runs in front of the static assets. It serves every page in two forms from the same URL:

- Browsers and chat assistants get HTML. The response carries `Link: </help.md>; rel="alternate"; type="text/markdown"`.
- Clients that prefer `text/markdown` in `Accept`, such as coding agents, get the Markdown twin. `worker/negotiate.ts` compares q-values. Markdown wins a tie only when the client names `text/markdown`. If the client accepts neither type, the Worker returns `406`.
- `/help.md`, `/de/help.md`, and `/index.md` serve the twins directly, with a `rel="canonical"` link to the HTML page. A missing `.md` returns a Markdown `404` that links to `/llms.txt`.
- Every page response sets `Vary: Accept`.

`src/pages/[...slug].md.ts` builds the twins from the same content modules as the HTML (`src/components/*/*-markdown.ts`). `src/pages/llms-full.txt.ts` joins the English twins. `bun run verify:built` fails if a page has no twin, if its headings differ from the HTML, or if a Markdown link is relative or broken.

The Worker also answers `www.underpressured.app` with a `301` to the apex, and sends `/compare/`, `/compare.html`, and `/index.html` to their canonical forms with a `301`. `worker/index.spec.ts` covers both.

`run_worker_first` sends images and `/_astro/*` straight to the asset server. `public/_headers` gives `/_astro/*` a one-year immutable `Cache-Control`. HTML keeps the default revalidation.

## Page dates

`src/shared/config/page-dates.ts` holds the date each page last changed in substance. The sitemap `<lastmod>`, the JSON-LD dates, and the "Last updated" lines on `/help` and `/benchmarks` read it. Update it when facts, numbers, or instructions change, not for wording or translation fixes. To test the Worker locally, run `bun run preview:cloudflare`. `wrangler dev` rewrites `https://underpressured.app` to `localhost` in response headers.

## How a deploy happens

| Event | Validate | Deploy |
| --- | --- | --- |
| Pull request | Yes | No |
| Push to `main` | Yes | Yes |
| Manual run | Yes | No |

The workflow is `.github/workflows/ci.yml`. The deploy job uploads the same `dist/` that passed validation.

## One-time setup

1. In Cloudflare, add the `underpressured.app` zone. Wait for the status **Active**.
2. Remove any apex CNAME record. It conflicts with the Worker custom domain.
3. Create an API token from the **Edit Cloudflare Workers** template. Scope it to this account and zone.
4. In GitHub, create the environment `production`. Add two secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

Wrangler creates the Worker, the DNS records, and the certificates for the apex and `www` on the first deploy. The `workers.dev` route is off. A custom domain fails if the zone already has another DNS record for that name, so delete any old `www` record first.

## Zone settings

These live in the Cloudflare dashboard, not in this repository:

- SSL/TLS > Edge Certificates: **Always Use HTTPS** on, and **HSTS** on.
- Caching > Configuration: **Crawler Hints** on. It sends IndexNow pings when content changes.

## Deploy from your machine

This skips CI. It uploads your local files, including uncommitted changes.

```bash
bun run cf:login
bun run deploy
```

## Roll back

Revert the change on `main` and push. CI deploys the revert.

## Failures

- Authentication fails: check the token scope and expiry, and the secrets in `production`.
- Custom domain fails: check that the zone is active in the same account, and that no apex CNAME exists.
- Build fails to fetch the font: Astro downloads it from Fontsource at build time. Allow outbound HTTPS.
