import { test, expect } from "@playwright/test";
import { contactCases, filterCases, sortCases } from "../../data/cases";
import { ContactPage } from "../../pages/ContactPage";
import { HomePage } from "../../pages/HomePage";

test("TC-CONT-002: a 49 character message is rejected", async ({ page }) => {
  const data = contactCases["TC-CONT-002"];
  const contact = new ContactPage(page);
  await contact.open();
  await contact.sendMessageOnly(data.message);
  await expect(page.getByText(data.expected)).toBeVisible();
});

test("TC-FILT-001: the Hammer filter lists only hammers", async ({ page }) => {
  const data = filterCases["TC-FILT-001"];
  const home = new HomePage(page);
  await home.open();
  await home.category(data.category).check();
  await expect(home.names.filter({ hasNotText: data.names })).toHaveCount(0);
  await expect(home.names.first()).toBeVisible();
});

test("TC-SORT-001: sort by price, low to high", async ({ page }) => {
  const data = sortCases["TC-SORT-001"];
  const home = new HomePage(page);
  await home.open();
  const products = await home.sortBy(data.option, data.query);
  const prices = products.map((p) => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  await expect(home.prices.first()).toHaveText(`$${prices[0].toFixed(2)}`);
});
