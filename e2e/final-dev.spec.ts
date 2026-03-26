import { expect, test } from "@playwright/test";
import { FINAL_ROUND_CONTENT } from "../src/entities/round/model";
import {
  finishRoundOneViaStorage,
  finishRoundTwoViaStorage,
  preparePlayers,
  setPlayerScoresViaStorage
} from "./helpers";

test("final round flow resolves bets, answers, and winner", async ({ page }) => {
  await preparePlayers(page);
  await finishRoundOneViaStorage(page);
  await finishRoundTwoViaStorage(page);
  await setPlayerScoresViaStorage(page, [1200, 800, -200]);

  await page.goto("/round/2/summary");
  await page.getByRole("link", { name: "Go to final" }).click();

  const finalistsCard = page.locator(".final-entry__card").first();
  await expect(finalistsCard).toContainText("Alice");
  await expect(finalistsCard).toContainText("Bob");
  await expect(finalistsCard).not.toContainText("Carol");
  await page.getByRole("button", { name: "Start final round" }).click();

  await page.locator("#final-bet-input").fill("300");
  await page.getByRole("button", { name: "Confirm bet" }).click();
  await page.locator("#final-bet-input").fill("200");
  await page.getByRole("button", { name: "Confirm bet" }).click();

  await page.getByRole("button", { name: "Player is ready, show question" }).click();
  await page.locator("#final-answer-input").fill(FINAL_ROUND_CONTENT.answer.en);
  await page.getByRole("button", { name: "Confirm answer" }).click();

  await page.getByRole("button", { name: "Player is ready, show question" }).click();
  await page.locator("#final-answer-input").fill("wrong answer");
  await page.getByRole("button", { name: "Confirm answer" }).click();

  await expect(page.getByRole("heading", { name: "Final reveal" })).toBeVisible();
  await page.getByRole("button", { name: "Show game result" }).click();

  await expect(page).toHaveURL(/\/result$/);
  await expect(page.getByText("Winner:")).toContainText("Alice");
});

test("dev mode tools edit score and mark questions as played", async ({ page }) => {
  await preparePlayers(page, { enableDevMode: true });

  await page.goto("/dev");
  await expect(page.getByRole("heading", { name: "Dev-mode" })).toBeVisible();

  const firstScoreForm = page.locator(".dev-page__card").first().locator("form").first();
  await firstScoreForm.locator("input[type='number']").fill("350");
  await firstScoreForm.getByRole("button", { name: "Set score" }).click();

  await page.goto("/round/1/board");
  await expect(page.locator(".round-board__players-list li").first()).toContainText("Alice: 350");

  await page.goto("/dev");
  await page.getByRole("button", { name: "Mark played" }).first().click();

  await page.goto("/round/1/board");
  await expect(page.locator(".round-board__played-cell")).toHaveCount(1);

  await page.goto("/");
  await page.getByLabel("Enable dev-mode").uncheck();
  await page.goto("/dev");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { name: "Your Game" })).toBeVisible();
});
