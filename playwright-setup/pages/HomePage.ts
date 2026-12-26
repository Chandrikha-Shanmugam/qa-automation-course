import type { Locator, Page } from "@playwright/test";

export class HomePage {
  readonly caption: Locator;
  readonly productNames: Locator;
  readonly noResults: Locator;

  constructor(private readonly page: Page) {
    this.caption = page.getByTestId("search-caption");
    this.productNames = page.getByTestId("product-name");
    this.noResults = page.getByTestId("no-results");
  }

  async open() {
    await this.page.goto("/");
    await this.productNames.first().waitFor();
  }

  async search(term: string) {
    await this.page.getByTestId("search-query").fill(term);
    await this.page.getByTestId("search-submit").click();
  }
}
