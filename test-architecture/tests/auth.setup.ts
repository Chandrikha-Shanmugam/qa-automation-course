import { test as setup, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { secret } from "../data/env";

const accounts = [
  { file: "playwright/.auth/user.json", email: "student@training.test", password: "TRAINING_USER_PASSWORD", name: "Student" },
  { file: "playwright/.auth/admin.json", email: "admin@training.test", password: "TRAINING_ADMIN_PASSWORD", name: "Admin" },
];

for (const account of accounts) {
  setup(`sign in once as ${account.name}`, async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.signIn(account.email, secret(account.password));
    await expect(page.getByRole("heading", { name: `Welcome, ${account.name}` })).toBeVisible();
    await page.context().storageState({ path: account.file }); // cookies and local storage
  });
}
