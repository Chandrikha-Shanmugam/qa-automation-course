import type { Locator, Page } from "@playwright/test";

export class HomePage {
  readonly names: Locator;
  readonly prices: Locator;

  constructor(private readonly page: Page) {
    this.names = page.getByTestId("product-name");
    this.prices = page.getByTestId("product-price");
  }

  async open() {
    await this.page.goto("/");
    await this.names.first().waitFor();
  }

  category(name: string) {
    return this.page.getByRole("checkbox", { name });
  }

  /** chooses a sort order and returns the data the shop sent back */
  async sortBy(label: string, query: string): Promise<{ price: number }[]> {
    const responsePromise = this.page.waitForResponse(
      (r) => r.url().endsWith("/products") && (r.request().postData() ?? "").includes(query),
    );
    await this.page.getByRole("combobox", { name: "sort" }).selectOption({ label });
    return (await (await responsePromise).json()).data;
  }
}
