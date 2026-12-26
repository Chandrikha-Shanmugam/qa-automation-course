import { test, expect } from "@playwright/test";
import { PRACTICE } from "./practice";

test.beforeEach(async ({ page }) => {
  await page.goto(PRACTICE);
});

test("typing and keys", async ({ page }) => {
  const notes = page.getByLabel("Notes");
  await notes.fill("first text");
  await notes.clear();
  await expect(notes).toHaveValue("");
  await notes.pressSequentially("abc", { delay: 100 }); // one key at a time
  await expect(notes).toHaveValue("abc");
  await notes.press("Enter");
  await expect(page.getByText("Last key: Enter")).toBeVisible();
});

test("checkboxes, radios and selects", async ({ page }) => {
  const offers = page.getByLabel("Email me offers");
  await offers.check();
  await expect(offers).toBeChecked();
  await offers.uncheck();
  await expect(offers).not.toBeChecked();
  await offers.setChecked(true);
  await expect(offers).toBeChecked();
  await page.getByRole("radio", { name: "Cash on delivery" }).check();
  await page.getByLabel("Country").selectOption("Nepal");
  await expect(page.getByLabel("Country")).toHaveValue("Nepal");
});

test("custom dropdown", async ({ page }) => {
  await page.getByRole("button", { name: "Choose size" }).click();
  await page.getByRole("option", { name: "Medium" }).click();
  await expect(page.getByRole("button", { name: "Medium" })).toBeVisible();
});

test("mouse actions and upload", async ({ page }) => {
  await page.getByTestId("dbl").dblclick();
  await expect(page.getByTestId("dbl")).toHaveText("Rename mode");

  await page.getByText("Help menu").hover();
  await expect(page.getByRole("link", { name: "Open help in new tab" })).toBeVisible();

  await page.getByLabel("Upload a file").setInputFiles({
    name: "note.txt", mimeType: "text/plain", buffer: Buffer.from("practice"),
  });
  await expect(page.getByText("Chosen: note.txt")).toBeVisible();

  await page.getByText("Drag me").dragTo(page.locator("#drop"));
  await expect(page.locator("#drop")).toHaveText("Dropped");
});
