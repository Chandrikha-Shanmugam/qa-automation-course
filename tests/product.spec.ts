import { test, expect } from "@playwright/test";

test("TC-PROD-003: the plus button increases the quantity", async ({ page }) => {
  await page.goto("/");
  // test data on a shared site changes, so choose a product that is in stock
  await page.locator("a.card").filter({ hasNot: page.getByTestId("out-of-stock") }).first().click();
  await page.getByRole("button", { name: "Increase quantity" }).click();

  await expect(page.getByRole("spinbutton", { name: "Quantity" })).toHaveValue("2");
});
