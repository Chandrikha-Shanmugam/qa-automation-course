import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",                  // where the spec files are
  timeout: 30_000,                     // one test may take 30 s
  expect: { timeout: 5_000 },          // one assertion may wait 5 s
  fullyParallel: true,                 // tests in one file may run together
  workers: process.env.CI ? 1 : 2,     // be gentle with a shared public site
  retries: process.env.CI ? 2 : 0,     // no retries on your computer
  forbidOnly: !!process.env.CI,        // fail if test.only was committed
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "https://practicesoftwaretesting.com",
    testIdAttribute: "data-test",      // the site marks elements with data-test
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    // add after: npx playwright install firefox webkit
    // { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    // { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
