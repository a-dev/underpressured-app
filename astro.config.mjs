// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import { patchCssModules } from "vite-css-modules";
import sitemap from "@astrojs/sitemap";

import { sharedViteConfig } from "./vite.shared.ts";
import { defaultLang, langs, siteLanguages } from "./src/shared/config/locale.ts";
import { pageUpdated } from "./src/shared/config/page-dates.ts";
import { pagePath, stripLang } from "./src/shared/lib/i18n.ts";

export default defineConfig({
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: defaultLang,
        locales: Object.fromEntries(langs.map((lang) => [lang, siteLanguages[lang].locale])),
      },
      serialize(item) {
        const page = stripLang(pagePath(new URL(item.url).pathname));
        const updated = pageUpdated[/** @type {keyof typeof pageUpdated} */ (page)];
        if (!updated)
          throw new Error(`Add ${page} to pageUpdated in src/shared/config/page-dates.ts.`);
        return { ...item, lastmod: updated };
      },
    }),
  ],
  i18n: {
    locales: langs,
    defaultLocale: defaultLang,
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Cherry Bomb One",
      cssVariable: "--font-cherry-bomb-one",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["cursive"],
    },
  ],
  output: "static",
  site: "https://underpressured.app",
  trailingSlash: "never",
  build: { format: "file" },
  vite: {
    ...sharedViteConfig,
    plugins: [
      patchCssModules({
        generateSourceTypes: true,
        declarationMap: true,
      }),
    ],
  },
});
