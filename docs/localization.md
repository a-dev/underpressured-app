# Localization

The site is in English, Spanish, Portuguese (Br), German, French, Arabic, Japanese, and Simplified Chinese. English pages have no prefix (`/help`). Other languages use a path prefix (`/es/help`, `/pt/help`, `/de/help`, `/fr/help`, `/ar/help`, `/ja/help`, `/zh/help`).

## How it works

- `src/shared/config/locale.ts` lists the site languages in `siteLanguages`. Each entry names the app locale (for screenshots and `hreflang`), the Open Graph locale, the name shown in the language menu, and the text direction. `page.astro` sets `dir` on `<html>` from it. The entry order is the language menu order. It follows the app's language list, with English first.
- `astro.config.mjs` reads that list for Astro i18n and the sitemap. Components get the language from `Astro.currentLocale` through `toLang()`.
- Pages live in `src/pages/[...lang]/` and build once per language through `langStaticPaths`. 404 pages are separate files, because Astro and Cloudflare look for `404.html` and `es/404.html`.
- Each feature keeps its copy in `content/<lang>.ts`. `content/index.ts` checks every language against English with the `Localized` type, so a missing key, a missing list item, or a changed screenshot name fails `bun run check`.
- Copy uses root paths such as `/benchmarks`. `RichText`, the footer, and other links call `localizePath()` to add the language prefix. Do not write `/es/` in copy.
- `scripts/check-built-output.mjs` fails when a page links to a page in another language without `hreflang`. Only the language menu and `<link rel="alternate">` carry `hreflang`.

## Add a language

1. Add the language to `siteLanguages` in `src/shared/config/locale.ts`, at its position in the app's language list.
2. Add its app locale folder to the glob in `src/components/screenshots.ts`.
3. Add `<lang>.ts` next to every `en.ts` under `src/components/*/content/`, and add it to `byLang` in each `index.ts`.
4. Add `src/pages/<lang>/404.astro`, which renders `NotFound` like the Spanish one.
5. Match the app's own UI strings from `App/Localizable.xcstrings` in the app repository, so help text names the controls users see.
6. Run `bun run check`, `bun run test`, and `bun run check:built`.

The hero heading scales down for lines longer than eight characters, so a longer translation does not overflow on phones.

## Right-to-left languages

Arabic sets `dir="rtl"`. Use logical properties (`inset-inline-start`, `padding-inline-end`) so layouts flip without extra rules. Where a rule must know the direction, as with the footer arrow and the docs sidebar scrollbar, select it with `:dir(rtl)`. In copy, write `←` where English writes `→`, and keep `>` in menu paths: browsers mirror it in right-to-left text.
