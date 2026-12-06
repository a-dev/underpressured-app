import { defaultExclude, defineConfig } from "vitest/config";

import { sharedViteConfig } from "./vite.shared.ts";

export default defineConfig({
  resolve: sharedViteConfig.resolve,
  test: {
    name: "unit",
    environment: "node",
    include: ["*.spec.ts", "src/**/*.spec.ts", "scripts/**/*.spec.ts", "worker/**/*.spec.ts"],
    exclude: [...defaultExclude],
  },
});
