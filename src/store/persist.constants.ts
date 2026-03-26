export const STORE_SCHEMA_VERSION = 1;

export const STORE_KEYS = {
  setup: "your-game/setup-store",
  roundOne: "your-game/round-one-store",
  roundTwo: "your-game/round-two-store",
  final: "your-game/final-store",
  dev: "your-game/dev-store",
  preferences: "your-game/preferences-store",
  stats: "your-game/stats-store",
  questionPacks: "your-game/question-packs-store"
} as const;

export const QUESTION_PROGRESS_KEYS = {
  roundOne: "your-game/round-one-question-progress",
  roundTwo: "your-game/round-two-question-progress"
} as const;

export const RESET_GAME_STORAGE_KEYS = [
  STORE_KEYS.setup,
  STORE_KEYS.roundOne,
  STORE_KEYS.roundTwo,
  STORE_KEYS.final,
  STORE_KEYS.dev,
  STORE_KEYS.preferences,
  QUESTION_PROGRESS_KEYS.roundOne,
  QUESTION_PROGRESS_KEYS.roundTwo
] as const;
