import { test, expect } from "../../fixtures/test";
import { secret } from "../../data/env";

test.describe("Sign in", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test("TC-AUTH-001: a valid user reaches the account", async ({ loginPage, accountPage, freshUser }) => {
    await loginPage.signIn(freshUser.email, secret("TRAINING_USER_PASSWORD"));
    await expect(accountPage.heading).toHaveText("Welcome, Test User");
  });

  test("TC-AUTH-002: a wrong password is refused", async ({ loginPage, page, freshUser }) => {
    await loginPage.signIn(freshUser.email, "not-the-password");
    await expect(loginPage.errors).toHaveText("Invalid email or password");
    await expect(page).toHaveURL(/\/login$/);
  });

  test("TC-AUTH-003: both fields are required", async ({ loginPage }) => {
    await loginPage.submit.click();
    await expect(loginPage.errors).toHaveText(["Email is required", "Password is required"]);
  });
});
