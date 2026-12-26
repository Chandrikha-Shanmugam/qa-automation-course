import { test, expect } from "@playwright/test";

test("TC-CONT-002: a 49 character message is rejected", async ({ page }) => {
  // Arrange
  await page.goto("/contact");
  // Act: the other fields stay empty, so nothing can be sent
  await page.getByLabel("Message *").fill("a".repeat(49));
  await page.getByRole("button", { name: "Send" }).click();
  // Assert: the exact expected result of the manual case
  await expect(page.getByText("Message must be minimal 50 characters")).toBeVisible();
});

test("TC-FILT-001: the Hammer filter lists only hammers", async ({ page }) => {
  await page.goto("/");
  const names = page.getByTestId("product-name");
  await expect(names.first()).toBeVisible();

  await page.getByRole("checkbox", { name: "Hammer" }).check();

  await expect(page.getByRole("checkbox", { name: "Hammer" })).toBeChecked();
  await expect(names.filter({ hasNotText: /hammer|mallet/i })).toHaveCount(0);
  await expect(names.first()).toBeVisible();
});

test("TC-SORT-001: sort by price, low to high", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("product-name").first()).toBeVisible();

  // start waiting before the action that causes the response
  // this shop sends the sort order in the request body
  const responsePromise = page.waitForResponse(
    (r) => r.url().endsWith("/products") && (r.request().postData() ?? "").includes("price,asc"),
  );
  await page.getByRole("combobox", { name: "sort" }).selectOption({ label: "Price (Low - High)" });
  const body = await (await responsePromise).json();

  const prices: number[] = body.data.map((p: { price: number }) => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  await expect(page.getByTestId("product-price").first()).toHaveText(`$${prices[0].toFixed(2)}`);
});

test("the Contact link opens the contact page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page).toHaveTitle(/Contact Us/);
});
