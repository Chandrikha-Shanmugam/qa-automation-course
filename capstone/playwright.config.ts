import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    testIdAttribute: "data-test",
    actionTimeout: 10_000,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: process.env.VIDEO ? { mode: "on", size: { width: 1280, height: 720 } } : "off",
  },
  projects: [
    { name: "api", testDir: "./tests/api", use: { baseURL: process.env.API_URL ?? "https://api.practicesoftwaretesting.com" } },
    { name: "ui", testDir: "./tests/ui", use: { ...devices["Desktop Chrome"], baseURL: process.env.BASE_URL ?? "https://practicesoftwaretesting.com" } },
  ],
});
