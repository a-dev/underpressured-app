import { fileURLToPath, URL } from "node:url";
import type { UserConfig } from "vite";

export const sharedViteConfig = {
  resolve: {
    alias: {
      "#styles": fileURLToPath(new URL("./src/shared/styles", import.meta.url)),
    },
  },
  css: {
    devSourcemap: true,
    modules: {
      localsConvention: "camelCaseOnly",
    },
  },
} satisfies UserConfig;
