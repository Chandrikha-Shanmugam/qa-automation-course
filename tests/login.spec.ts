import { test, expect } from "@playwright/test";

test("TC-LOGIN-001: empty login asks for both fields", async ({ page }) => {
  await page.goto("/auth/login");
  await page.getByTestId("login-submit").click();

  await expect(page.getByText("Email is required")).toBeVisible();
  await expect(page.getByText("Password is required")).toBeVisible();
});
