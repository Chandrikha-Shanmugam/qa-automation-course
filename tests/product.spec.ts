import { test, expect } from "@playwright/test";

test("TC-PROD-003: the plus button increases the quantity", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("product-name").filter({ hasText: "Combination Pliers" }).click();
  await page.getByRole("button", { name: "Increase quantity" }).click();

  await expect(page.getByRole("spinbutton", { name: "Quantity" })).toHaveValue("2");
});
