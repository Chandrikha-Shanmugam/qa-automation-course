import { test, expect } from "../../fixtures/test";
import { secret } from "../../data/env";

test.describe("Tasks", () => {
  // every test gets its own account, so tests cannot disturb each other
  test.beforeEach(async ({ loginPage, freshUser }) => {
    await loginPage.open();
    await loginPage.signIn(freshUser.email, secret("TRAINING_USER_PASSWORD"));
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) console.log(`failed on ${page.url()}`);
  });

  test("TC-TASK-001: a new task is listed", async ({ accountPage }) => {
    await accountPage.addTask("Write test cases");
    await expect(accountPage.tasks).toHaveText(["Write test cases"]);
  });

  test("TC-TASK-002: the count follows the list", async ({ accountPage }) => {
    await accountPage.addTask("Review report");
    await accountPage.addTask("Log defect");
    await expect(accountPage.count).toHaveText("2 tasks");
  });
});
