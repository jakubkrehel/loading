import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "loading-dev": fileURLToPath(new URL("src/index.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.tsx", "apps/web/src/**/*.test.tsx"],
  },
});
