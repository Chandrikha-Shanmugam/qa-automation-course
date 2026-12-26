import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

if (existsSync(".env")) process.loadEnvFile(".env"); // your local secrets, never committed

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 4,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { testIdAttribute: "data-test", screenshot: "only-on-failure", trace: "retain-on-failure" },
  // starts the training app before the tests and stops it afterwards
  webServer: { command: "node app/server.js", url: "http://127.0.0.1:4318/login", reuseExistingServer: false },
  projects: [
    { name: "setup", testMatch: /auth\.setup\.ts/, use: { baseURL: "http://127.0.0.1:4318" } },
    { name: "app", testDir: "./tests/app", dependencies: ["setup"], use: { ...devices["Desktop Chrome"], baseURL: "http://127.0.0.1:4318" } },
    { name: "toolshop", testDir: "./tests/toolshop", use: { ...devices["Desktop Chrome"], baseURL: "https://practicesoftwaretesting.com" } },
  ],
});
