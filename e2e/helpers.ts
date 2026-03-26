import { expect, type Page } from "@playwright/test";
import { getRoundOneTopics, getRoundTwoTopics } from "../src/entities/round/model";
import { STORE_KEYS } from "../src/store/persist.constants";

const DEFAULT_PLAYER_NAMES = ["Alice", "Bob", "Carol"];
const ROUND_ONE_QUESTION_IDS = getRoundOneTopics("en").flatMap((topic) =>
  topic.questions.map((question) => question.id)
);
const ROUND_TWO_QUESTION_IDS = getRoundTwoTopics("en").flatMap((topic) =>
  topic.questions.map((question) => question.id)
);

type PersistedEnvelope = {
  state?: Record<string, unknown>;
  version?: number;
};

async function patchPersistedState(
  page: Page,
  storageKey: string,
  patch: Record<string, unknown>
): Promise<void> {
  await page.evaluate(
    ({ key, partial }) => {
      const rawValue = localStorage.getItem(key);
      const parsedValue = rawValue
        ? (JSON.parse(rawValue) as PersistedEnvelope)
        : { state: {}, version: 1 };
      const currentState =
        parsedValue.state && typeof parsedValue.state === "object" ? parsedValue.state : {};
      const nextValue: PersistedEnvelope = {
        version: parsedValue.version ?? 1,
        state: {
          ...currentState,
          ...partial
        }
      };

      localStorage.setItem(key, JSON.stringify(nextValue));
    },
    { key: storageKey, partial: patch }
  );
}

export async function preparePlayers(
  page: Page,
  options?: {
    enableDevMode?: boolean;
    names?: string[];
  }
): Promise<void> {
  const names = options?.names ?? DEFAULT_PLAYER_NAMES;

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Your Game" })).toBeVisible();

  if (options?.enableDevMode) {
    await page.getByLabel("Enable dev-mode").check();
  }

  for (const [index, name] of names.entries()) {
    await page.locator(`input[id="player-name-${index + 1}"]`).fill(name);
  }

  await page.getByRole("button", { name: "Save players" }).click();
  await expect(page.getByRole("heading", { name: "Players are ready" })).toBeVisible();
}

export async function openRoundOneBoard(page: Page): Promise<void> {
  await page.getByRole("link", { name: "Go to round one board" }).click();
  await expect(page).toHaveURL(/\/round\/1\/board$/);
}

export async function finishRoundOneViaStorage(page: Page): Promise<void> {
  await patchPersistedState(page, STORE_KEYS.roundOne, {
    selectedQuestionId: null,
    playedQuestionIds: ROUND_ONE_QUESTION_IDS
  });
}

export async function finishRoundTwoViaStorage(page: Page): Promise<void> {
  await patchPersistedState(page, STORE_KEYS.roundTwo, {
    isInitialized: true,
    chooserPlayerId: "player-1",
    selectedQuestionId: null,
    playedQuestionIds: ROUND_TWO_QUESTION_IDS
  });
}

export async function setPlayerScoresViaStorage(
  page: Page,
  scores: [number, number, number]
): Promise<void> {
  await page.evaluate(
    ({ key, nextScores }) => {
      const rawValue = localStorage.getItem(key);

      if (!rawValue) {
        throw new Error("Setup store is not initialized.");
      }

      const parsedValue = JSON.parse(rawValue) as PersistedEnvelope;
      const currentState = parsedValue.state as
        | {
            readyPlayers?: Array<Record<string, unknown>>;
          }
        | undefined;

      if (!currentState?.readyPlayers || currentState.readyPlayers.length === 0) {
        throw new Error("No ready players in setup store.");
      }

      const nextPlayers = currentState.readyPlayers.map((player, index) => ({
        ...player,
        score: nextScores[index] ?? 0
      }));

      const nextValue: PersistedEnvelope = {
        version: parsedValue.version ?? 1,
        state: {
          ...currentState,
          readyPlayers: nextPlayers
        }
      };

      localStorage.setItem(key, JSON.stringify(nextValue));
    },
    { key: STORE_KEYS.setup, nextScores: scores }
  );
}
