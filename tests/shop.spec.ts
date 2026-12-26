import { test, expect } from "@playwright/test";

test("TC-SORT-001: sort by price, low to high", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("product-price").first().waitFor();
  await page.getByRole("combobox", { name: "sort" }).selectOption({ label: "Price (Low - High)" });

  await expect(async () => {
    const texts = await page.getByTestId("product-price").allTextContents();
    const prices = texts.map((text) => Number(text.replace("$", "")));
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  }).toPass({ timeout: 10_000 });
});

test("TC-CONT-002: a 49 character message is rejected", async ({ page }) => {
  await page.goto("/contact");
  await page.getByTestId("message").fill("a".repeat(49));
  await page.getByTestId("contact-submit").click();

  await expect(page.getByText("Message must be minimal 50 characters")).toBeVisible();
});
