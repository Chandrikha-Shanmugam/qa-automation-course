import type { Page } from "@playwright/test";

export class ContactPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto("/contact");
  }

  async sendMessageOnly(message: string) {
    await this.page.getByLabel("Message *").fill(message);
    await this.page.getByRole("button", { name: "Send" }).click();
  }
}
