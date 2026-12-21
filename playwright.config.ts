import { resolve } from "node:path";
import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";

const outputDir = resolve("build/playwright");

process.env.MOZ_APP_DATA ??= resolve(outputDir, "firefox");
process.env.MOZ_LOCAL_APP_DATA ??= resolve(outputDir, "firefox-cache");

export default defineConfig({
  forbidOnly: !!process.env.CI,
  outputDir,
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        permissions: ["clipboard-write"],
      },
    },
    { name: "firefox", use: { browserName: "firefox" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  testDir: "./tests/web",
  use: { baseURL, reducedMotion: "no-preference" },
  webServer: {
    command: "pnpm --filter web start --hostname 127.0.0.1 --port 4173",
    env: { INTERFERE_ENVIRONMENT: "preview" },
    url: baseURL,
  },
  workers: 1,
});
