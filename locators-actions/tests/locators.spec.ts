import { test, expect } from "@playwright/test";
import { PRACTICE } from "./practice";

test.beforeEach(async ({ page }) => {
  await page.goto(PRACTICE);
});

test("the recommended locators", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Practice page" })).toBeVisible();
  await page.getByLabel("Full name").fill("Asha");
  await page.getByPlaceholder("Search tools").fill("hammer");
  await expect(page.getByText("12 items in stock")).toBeVisible();
  await expect(page.getByAltText("Claw hammer")).toBeVisible();
  await expect(page.getByTitle("Close banner")).toBeEnabled();
  await expect(page.getByTestId("cart-note")).toHaveText("Cart is empty");
  // CSS, then XPath only when nothing else works
  await expect(page.locator("#country")).toHaveValue("India");
  await expect(page.locator("xpath=//table//tr[3]/td[1]")).toHaveText("A-102");
});

test("chaining, filter and position", async ({ page }) => {
  const products = page.getByRole("list", { name: "Products" }).getByRole("listitem");
  await expect(products).toHaveCount(3);
  await expect(products.first()).toContainText("Pliers");
  await expect(products.last()).toContainText("Saw");
  await expect(products.nth(1)).toContainText("Hammer");

  const hammer = products.filter({ hasText: "Hammer" });
  await hammer.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.getByTestId("cart-note")).toHaveText("Added Hammer");
});

test("a button inside a table row", async ({ page }) => {
  const row = page.getByRole("row").filter({ hasText: "A-102" });
  await expect(row).toContainText("Pending");
  await row.getByRole("button", { name: "View" }).click();
  await expect(page.getByTestId("order-note")).toHaveText("Viewing A-102");
});

test("inside an iframe", async ({ page }) => {
  const frame = page.frameLocator('iframe[title="Newsletter"]');
  await frame.getByLabel("Your email").fill("asha@example.com");
  await frame.getByRole("button", { name: "Subscribe" }).click();
  await expect(frame.getByText("Thank you")).toBeVisible();
});
