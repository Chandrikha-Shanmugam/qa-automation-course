import type { Page } from "@playwright/test";
import { url } from "./site.ts";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(url("/auth/login"));
    await this.page.getByTestId("email").waitFor();
  }

  async submit() {
    await this.page.getByTestId("login-submit").click();
  }

  error(field: "email" | "password") {
    return this.page.getByTestId(`${field}-error`);
  }
}
