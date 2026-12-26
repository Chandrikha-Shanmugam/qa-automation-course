import { defineConfig } from "@playwright/test";

// only for the local practice server: npx playwright test -c training/playwright.config.ts
export default defineConfig({ testDir: ".", reporter: "list" });
