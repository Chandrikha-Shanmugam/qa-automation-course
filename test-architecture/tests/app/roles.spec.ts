import { test, expect } from "../../fixtures/test";

test.describe("as a user", () => {
  test.use({ storageState: "playwright/.auth/user.json" }); // already signed in

  test("TC-ROLE-001: the account opens without signing in again", async ({ accountPage }) => {
    await accountPage.open();
    await expect(accountPage.heading).toHaveText("Welcome, Student");
  });

  test("TC-ROLE-002: a user cannot open the admin panel", async ({ page }) => {
    const response = await page.goto("/admin");
    expect(response?.status()).toBe(403);
    await expect(page.getByRole("heading", { name: "Access denied" })).toBeVisible();
  });
});

test.describe("as an admin", () => {
  test.use({ storageState: "playwright/.auth/admin.json" });

  test("TC-ROLE-003: an admin opens the admin panel", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Admin panel" })).toBeVisible();
  });
});
