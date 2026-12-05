import { fileURLToPath, URL } from "node:url";
import type { UserConfig } from "vite";
import { siteLocale } from "./src/shared/config/locale.ts";

export const sharedViteConfig = {
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "#styles": fileURLToPath(new URL("./src/shared/styles", import.meta.url)),
      // Only the site locale's screenshots enter the build. A glob over all locales would emit every PNG.
      "#screenshots": fileURLToPath(
        new URL(`./src/assets/screenshots/${siteLocale}/light`, import.meta.url),
      ),
    },
  },
  css: {
    devSourcemap: true,
    modules: {
      localsConvention: "camelCaseOnly",
    },
  },
} satisfies UserConfig;
