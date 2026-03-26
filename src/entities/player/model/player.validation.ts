import { PLAYER_NAME_MAX_LENGTH, PLAYER_NAME_MIN_LENGTH, type PlayerDraft } from "./player.types";

type AppLanguage = "en" | "ru";

export function normalizePlayerName(rawName: string): string {
  return rawName.trim().replace(/\s+/g, " ");
}

export function isValidPlayerName(name: string): boolean {
  const normalizedName = normalizePlayerName(name);

  return (
    normalizedName.length >= PLAYER_NAME_MIN_LENGTH &&
    normalizedName.length <= PLAYER_NAME_MAX_LENGTH
  );
}

export function getPlayerNameError(name: string, language: AppLanguage = "en"): string | null {
  const normalizedName = normalizePlayerName(name);

  if (normalizedName.length < PLAYER_NAME_MIN_LENGTH) {
    return language === "ru" ? "Введите имя игрока." : "Enter a player name.";
  }

  if (normalizedName.length > PLAYER_NAME_MAX_LENGTH) {
    return language === "ru"
      ? `Имя должно быть не длиннее ${PLAYER_NAME_MAX_LENGTH} символов.`
      : `Name must be no longer than ${PLAYER_NAME_MAX_LENGTH} characters.`;
  }

  return null;
}

export function getPlayerKeysError(
  drafts: PlayerDraft[],
  language: AppLanguage = "en"
): string | null {
  const selectedKeys = drafts.map((draft) => draft.buzzKey);
  const uniqueKeys = new Set(selectedKeys);

  if (uniqueKeys.size !== selectedKeys.length) {
    return language === "ru"
      ? "Клавиши игроков должны быть уникальными."
      : "Player keys must be unique.";
  }

  return null;
}
