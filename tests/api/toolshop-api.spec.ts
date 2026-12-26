import { test, expect } from "@playwright/test";

const api = process.env.API_URL ?? "https://api.practicesoftwaretesting.com";

test("API-01: search returns matching products", async ({ request }) => {
  const response = await request.get(`${api}/products/search?q=pliers`);

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  for (const product of body.data) {
    expect(product.name.toLowerCase()).toContain("pliers");
  }
});

test("API-02: sorting by price is ascending", async ({ request }) => {
  const response = await request.get(`${api}/products?sort=price,asc`);

  expect(response.status()).toBe(200);
  const body = await response.json();
  const prices: number[] = body.data.map((p: { price: number }) => p.price);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test("API-03 (negative): wrong login is refused", async ({ request }) => {
  const response = await request.post(`${api}/users/login`, {
    data: { email: "nobody.qa-course@example.com", password: "made-up-wrong-value" },
  });

  expect(response.status()).toBe(401);
  const body = await response.json();
  expect(body.error).toBe("Unauthorized");
  expect(body.access_token).toBeUndefined();
});
