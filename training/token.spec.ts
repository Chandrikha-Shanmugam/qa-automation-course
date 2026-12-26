import { test, expect } from "@playwright/test";

const api = "http://127.0.0.1:8321";

test("pass the token from login to the next request", async ({ request }) => {
  const login = await request.post(`${api}/login`, {
    data: { user: "trainee", password: "practice-only" },   // made-up, local server only
  });
  expect(login.status()).toBe(200);
  const { access_token } = await login.json();

  const me = await request.get(`${api}/me`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  expect(me.status()).toBe(200);
  expect((await me.json()).user).toBe("trainee");
});
