import { test as base, expect } from "@playwright/test";
import { AccountPage } from "../pages/AccountPage";
import { LoginPage } from "../pages/LoginPage";

type Fixtures = {
  loginPage: LoginPage;
  accountPage: AccountPage;
  freshUser: { email: string };
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  // prepares a new account for one test
  freshUser: async ({ request }, use) => {
    const response = await request.post("/api/test/users");
    expect(response.status()).toBe(201);
    await use(await response.json());
  },
});

export { expect };
