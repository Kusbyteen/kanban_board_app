import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => page.goto("/"));

test("shows one populated five column board", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Product launch" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Kanban board" }).locator("section[aria-label]")).toHaveCount(5);
  await expect(page.getByText("Map the onboarding journey")).toBeVisible();
});

test("renames a column", async ({ page }) => {
  await page.getByRole("button", { name: "Backlog", exact: true }).click();
  const nameInput = page.getByRole("textbox", { name: "Column name" });
  await nameInput.fill("Ideas");
  await nameInput.press("Enter");
  await expect(page.getByRole("button", { name: "Ideas", exact: true })).toBeVisible();
});

test("creates and deletes a card", async ({ page }) => {
  await page.getByRole("button", { name: "Add a card" }).first().click();
  await page.getByRole("textbox", { name: "Card title" }).fill("Prepare launch notes");
  await page.getByRole("textbox", { name: "Card details" }).fill("Write the release summary.");
  await page.getByRole("button", { name: "Add card" }).click();
  await expect(page.getByText("Prepare launch notes")).toBeVisible();
  await page.getByRole("button", { name: "Delete Prepare launch notes" }).click();
  await expect(page.getByText("Prepare launch notes")).toHaveCount(0);
});

test("moves a card with the keyboard accessible column control", async ({ page }) => {
  await page.getByLabel("Move Map the onboarding journey to column").selectOption("up-next");
  const upNext = page.getByRole("region", { name: "Up next" });
  await expect(upNext.getByText("Map the onboarding journey")).toBeVisible();
});

test("moves a card by dragging it between columns", async ({ page }) => {
  const card = page.locator(".task-card").filter({ hasText: "Map the onboarding journey" });
  await card.dragTo(page.getByRole("region", { name: "Up next" }));
  await expect(page.getByRole("region", { name: "Up next" }).getByText("Map the onboarding journey")).toBeVisible();
});

test("reorders a card within a column by dragging it above another card", async ({ page }) => {
  const backlog = page.getByRole("region", { name: "Backlog" });
  const card = backlog.locator(".task-card").filter({ hasText: "Explore customer interviews" });
  const firstCard = backlog.locator(".task-card").filter({ hasText: "Map the onboarding journey" });
  await card.dragTo(firstCard, { targetPosition: { x: 80, y: 2 } });
  await expect(backlog.locator(".task-card h3")).toHaveText([
    "Explore customer interviews",
    "Map the onboarding journey",
    "Audit help center content",
  ]);
});

test("offers accessible controls to reorder a card within its column", async ({ page }) => {
  await page.getByRole("button", { name: "Move Audit help center content down" }).click();
  await expect(page.getByRole("region", { name: "Backlog" }).locator(".task-card h3")).toHaveText([
    "Map the onboarding journey",
    "Explore customer interviews",
    "Audit help center content",
  ]);
});

test("keeps the five column board usable on a small screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("heading", { name: "Product launch" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Add a card" }).first()).toBeVisible();
});
