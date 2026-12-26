import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test.describe("Toolshop smoke tests", () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.open();
  });

  test.afterEach(async ({}, testInfo) => {
    console.log(`finished: ${testInfo.title} -> ${testInfo.status}`);
  });

  test("TC-SRCH-001: searching for pliers shows pliers", async () => {
    await test.step("search for pliers", async () => {
      await home.search("pliers");
    });

    await test.step("every result is a pliers product", async () => {
      await expect(home.caption).toContainText("pliers");
      // retries until no other product is left in the list
      await expect(home.productNames.filter({ hasNotText: /pliers/i })).toHaveCount(0);
      await expect(home.productNames.first()).toContainText(/pliers/i);
    });
  });

  test("TC-SRCH-002: a search with no match says so", async () => {
    await home.search("zzzznomatch");
    await expect(home.noResults).toBeVisible();
    await expect(home.productNames).toHaveCount(0);
  });

  test("TC-LOGIN-001: empty login asks for both fields", async ({ page }) => {
    await page.goto("/auth/login");
    await page.getByTestId("login-submit").click();
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();
  });

  test("checkout shows a confirmation", async () => {
    test.skip(true, "needs an account and places an order on a shared site");
  });
});
