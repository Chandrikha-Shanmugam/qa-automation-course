import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.ts";

test("TC-LOGIN-001 (negative): both fields empty shows both messages", async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.submit();

  await expect(login.error("email")).toContainText("Email is required");
  await expect(login.error("password")).toContainText("Password is required");
});
