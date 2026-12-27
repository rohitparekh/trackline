import { expect, test } from "@playwright/test";

test("an admin creates a project, adds a task and marks it done", async ({ page }) => {
  const projectName = `Test project ${Date.now()}`;

  await page.goto("/login");
  await page.getByLabel("Email").fill("admin@example.com");
  await page.getByLabel("Password").fill(process.env.DEMO_ADMIN_PASSWORD ?? "");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await page.getByRole("link", { name: "New project" }).click();
  await page.getByLabel("Project name").fill(projectName);
  await page.getByLabel(/Asha Demo/).check();
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page.getByRole("heading", { name: projectName })).toBeVisible();

  await page.getByRole("link", { name: "Add task" }).click();
  await page.getByLabel("Title").fill("Check the homepage");
  await page.getByLabel("Assignee").selectOption({ label: "Asha Demo" });
  await page.getByRole("button", { name: "Add task" }).click();

  const status = page.getByLabel("Status of Check the homepage");
  await status.selectOption("DONE");
  await expect(status).toBeEnabled();
  await page.reload();
  await expect(status).toHaveValue("DONE");
});
