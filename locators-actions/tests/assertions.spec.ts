import { test, expect } from "@playwright/test";
import { PRACTICE } from "./practice";

test("web-first assertions", async ({ page }) => {
  await page.goto(PRACTICE);
  const offer = page.getByTestId("offer");
  const next = page.getByRole("button", { name: "Continue" });
  await expect(offer).toBeHidden();
  await expect(next).toBeDisabled();

  await page.getByRole("button", { name: "Load offer" }).click(); // takes 2 seconds

  await expect(offer).toBeVisible(); // retries until it appears
  await expect(offer).toHaveText("10% off today");
  await expect(offer).toContainText("10%");
  await expect(next).toBeEnabled();
  await expect(page.getByLabel("Full name")).toHaveValue("");
  await expect(page.getByAltText("Claw hammer")).toHaveAttribute("width", "60");
  await expect(page.getByRole("row")).toHaveCount(3);
  await expect(page).toHaveTitle("Practice Page - Locators");
  await expect(page).toHaveURL(/index\.html$/);
});

test("expect for API response values", async ({ request }) => {
  const response = await request.get("https://api.practicesoftwaretesting.com/products");
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
});
