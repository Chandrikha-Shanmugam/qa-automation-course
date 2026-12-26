import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  expect: { timeout: 5_000 },
  workers: 2, // be gentle with a shared public site
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "https://practicesoftwaretesting.com",
    testIdAttribute: "data-test",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
