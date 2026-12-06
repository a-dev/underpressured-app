# Underpressured

The website for Underpressured, a macOS app for image compression. Astro builds a static site. Cloudflare Workers serves it at `https://underpressured.app`, as HTML and, for clients that ask, Markdown.

## Run locally

Use Node.js 24 and Bun 1.4.4.

```bash
bun install --frozen-lockfile
bun run dev
```

## Commands

| Command                      | Action                                                  |
| ---------------------------- | ------------------------------------------------------- |
| `bun run check`              | Type-check Astro files (isolated TypeScript 6 checker). |
| `bun run lint`               | Lint scripts.                                           |
| `bun run stylelint`          | Lint CSS.                                               |
| `bun run format:check`       | Check formatting.                                       |
| `bun run test`               | Run unit tests.                                         |
| `bun run check:built`        | Build, then check links and canonicals in `dist/`.      |
| `bun run deploy:check`       | Build and run a Wrangler dry run.                       |
| `bun run preview:cloudflare` | Build and serve with the local Cloudflare runtime.      |

The Astro checker runs with pinned TypeScript 6 packages. The project keeps TypeScript 7. SonarJS rules run through Oxlint’s `jsPlugins`. Its isolated install in `tools/sonarjs/` uses TypeScript 5 because SonarJS cannot load against TypeScript 7; `postinstall` installs it automatically.

## Project map

| Path                                     | Content                                                                                                                                                                                                                                                                  |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/pages/`                             | Routes in `[...lang]/`: `/`, `/compare`, `/benchmarks`, `/help`, `/support`, `/privacy`, each also under `/es`, `/pt`, `/de`, `/fr`, `/ar`, `/ja`, and `/zh`. 404 pages per language. `[...slug].md.ts` and `llms-full.txt.ts` build the Markdown twins.                 |
| `src/components/`                        | Shared UI (`display-heading`, `data-table`, `rich-text`, `screenshot`, etc.) and route feature folders (`home/`, `compare/`, `benchmarks/`, `help/`, `support/`, `privacy/`, `docs/`) with `content/<lang>.ts` copy. `site/content/` holds header, footer, and 404 copy. |
| `src/assets/screenshots/<locale>/light/` | App screenshots, already compressed.                                                                                                                                                                                                                                     |
| `src/shared/styles/`                     | Palette, semantic colors, global CSS, and `atoms.module.css`.                                                                                                                                                                                                            |
| `src/shared/config/`                     | Site constants, reference links, site languages (`locale.ts`), and Web3Forms access key.                                                                                                                                                                                 |
| `src/shared/lib/`, `src/scripts/`        | Shared rich-text parser, interactive scripts, and unit tests.                                                                                                                                                                                                            |
| `worker/`                                | Cloudflare Worker in front of the static assets: `Accept: text/markdown` negotiation, `Link` and `Vary` headers. See [Deployment](docs/deployment.md#worker-and-markdown-for-agents).                                                                                    |
| `docs/design/`                           | Icon, palette, and original video recordings.                                                                                                                                                                                                                            |

## Docs

- [Deployment](docs/deployment.md): CI, Cloudflare setup, rollback.
- [Support form](docs/support-form.md): Web3Forms integration.
- [Localization](docs/localization.md): site languages and how to add one.
- [AGENTS.md](AGENTS.md): code and CSS rules.
