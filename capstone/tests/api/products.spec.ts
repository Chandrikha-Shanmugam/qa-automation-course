import { test, expect } from "@playwright/test";

test("TC-SRCH-001: a search returns only matching products", async ({ request }) => {
  const response = await request.get("/products/search?q=hammer");

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.total).toBeGreaterThan(0);
  for (const product of body.data) expect(product.name.toLowerCase()).toContain("hammer");
});

test("TC-SRCH-002 (negative): a search with no match returns nothing", async ({ request }) => {
  const response = await request.get("/products/search?q=zzzz");

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.total).toBe(0);
  expect(body.data).toEqual([]);
});

test("TC-SORT-001: price low to high never goes down", async ({ request }) => {
  const response = await request.get("/products?sort=price,asc");

  expect(response.status()).toBe(200);
  const body = await response.json();
  const prices: number[] = body.data.map((p: { price: number }) => p.price);
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
