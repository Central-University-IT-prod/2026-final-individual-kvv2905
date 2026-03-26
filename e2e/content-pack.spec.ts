import { expect, test, type Page } from "@playwright/test";
import { finishRoundOneViaStorage, openRoundOneBoard, preparePlayers } from "./helpers";

async function expectBoardStructure(page: Page, expectedCosts: string[]): Promise<string[]> {
  const table = page.locator(".round-board__table");
  const rows = table.locator("tbody tr");

  await expect(rows).toHaveCount(6);
  await expect(table.locator("button.round-board__cell")).toHaveCount(30);

  const headers = table.locator("thead th");
  const headerTexts = await headers.allTextContents();
  const costHeaders = headerTexts.slice(1).map((value) => value.trim());

  expect(costHeaders).toEqual(expectedCosts);

  const topics = (await table.locator("tbody th.round-board__topic-cell").allTextContents()).map(
    (value) => value.trim()
  );

  for (let index = 0; index < 6; index += 1) {
    await expect(rows.nth(index).locator("button.round-board__cell")).toHaveCount(5);
  }

  return topics;
}

test("built-in pack provides full boards and unique topics across rounds", async ({ page }) => {
  await preparePlayers(page);
  await openRoundOneBoard(page);

  const roundOneTopics = await expectBoardStructure(page, ["100", "200", "300", "400", "500"]);

  await finishRoundOneViaStorage(page);
  await page.goto("/round/1/summary");
  await expect(page).toHaveURL(/\/round\/1\/summary$/);
  await page.getByRole("link", { name: "Go to round two" }).click();
  await expect(page).toHaveURL(/\/round\/2\/board$/);

  const roundTwoTopics = await expectBoardStructure(page, ["200", "400", "600", "800", "1000"]);
  const roundOneTopicsSet = new Set(roundOneTopics.map((topic) => topic.toLowerCase()));
  const repeatedTopics = roundTwoTopics.filter((topic) =>
    roundOneTopicsSet.has(topic.toLowerCase())
  );

  expect(repeatedTopics).toEqual([]);
});
