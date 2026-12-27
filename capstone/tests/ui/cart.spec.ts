import { test, expect } from "@playwright/test";
import { CartPage } from "../../pages/CartPage.ts";

const money = (text: string) => Number(text.replace(/[^0-9.]/g, ""));

test("TC-CART-001 (smoke): add two items to the cart", async ({ page }) => {
  const cart = new CartPage(page);
  await cart.add("Combination Pliers", 2);
  await cart.open();

  await expect(cart.quantity).toHaveValue("2");
  const price = money(await cart.unitPrice.innerText());
  const expected = `$${(price * 2).toFixed(2)}`;
  await expect(cart.lineTotal).toHaveText(expected);
  await expect(cart.total).toHaveText(expected);
});

test("TC-CART-002 (regression): a changed quantity updates the total", async ({ page }) => {
  const cart = new CartPage(page);
  await cart.add("Combination Pliers", 2);
  await cart.open();
  const price = money(await cart.unitPrice.innerText());

  await cart.changeQuantity(3);

  const expected = `$${(price * 3).toFixed(2)}`;
  await expect(cart.lineTotal).toHaveText(expected);
  await expect(cart.total).toHaveText(expected);
});
