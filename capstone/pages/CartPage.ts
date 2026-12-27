import type { Page } from "@playwright/test";
import { url } from "./site.ts";

export class CartPage {
  constructor(private readonly page: Page) {}

  /** opens a product, adds the quantity and waits until the header shows it in the cart */
  async add(product: string, quantity: number) {
    await this.page.goto(url("/"));
    await this.page.getByTestId("product-name").filter({ hasText: product }).first().click();
    await this.page.getByTestId("add-to-cart").waitFor();
    await this.page.getByTestId("quantity").fill(String(quantity));
    await this.page.getByTestId("add-to-cart").click();
    await this.page.getByTestId("cart-quantity").filter({ hasText: String(quantity) }).waitFor();
  }

  async open() {
    await this.page.getByTestId("nav-cart").click();
    await this.quantity.waitFor();
  }

  get quantity() {
    return this.page.getByTestId("product-quantity");
  }

  get unitPrice() {
    return this.page.getByTestId("product-price");
  }

  get lineTotal() {
    return this.page.getByTestId("line-price");
  }

  get total() {
    return this.page.getByTestId("cart-total");
  }

  async changeQuantity(quantity: number) {
    await this.quantity.fill(String(quantity));
    await this.quantity.press("Tab");
  }
}
