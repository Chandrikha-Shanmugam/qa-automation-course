import type { Locator, Page } from "@playwright/test";

export class AccountPage {
  readonly heading: Locator;
  readonly tasks: Locator;
  readonly count: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", { level: 1 });
    this.tasks = page.getByRole("list", { name: "Tasks" }).getByRole("listitem");
    this.count = page.getByTestId("count");
  }

  async open() {
    await this.page.goto("/account");
  }

  async addTask(title: string) {
    await this.page.getByLabel("New task").fill(title);
    await this.page.getByRole("button", { name: "Add task" }).click();
  }
}
