import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  use: {
    baseURL: process.env.BASE_URL ?? "https://practicesoftwaretesting.com",
    channel: "chrome",                 // use the installed Chrome
    testIdAttribute: "data-test",
  },
});
