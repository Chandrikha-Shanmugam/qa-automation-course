import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { PRACTICE } from "./practice";

test.beforeEach(async ({ page }) => {
  await page.goto(PRACTICE);
});

test("accept a dialog", async ({ page }) => {
  page.on("dialog", async (dialog) => {
    expect(dialog.message()).toBe("Delete this item?");
    await dialog.accept();
  });
  await page.getByRole("button", { name: "Delete item" }).click();
  await expect(page.getByTestId("delete-note")).toHaveText("Item deleted");
});

test("dismiss a dialog", async ({ page }) => {
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Delete item" }).click();
  await expect(page.getByTestId("delete-note")).toHaveText("Item kept");
});

test("a new tab", async ({ page }) => {
  await page.getByText("Help menu").hover();
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("link", { name: "Open help in new tab" }).click();
  const help = await popupPromise;
  await expect(help).toHaveTitle("Help - Practice Page");
  await expect(help.getByRole("heading", { name: "Help" })).toBeVisible();
});

test("a download", async ({ page }, testInfo) => {
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download report" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("report.csv");
  const file = testInfo.outputPath("report.csv");
  await download.saveAs(file);
  expect(await readFile(file, "utf8")).toContain("Pliers,2");
});
