import {
  DEFAULT_SETUP_AVATARS,
  DEFAULT_SETUP_KEYS,
  type Player,
  type PlayerDraft
} from "../entities/player/model";

type SetupPhase = "editing" | "ready";

interface SetupStoreStateSnapshot {
  phase?: SetupPhase;
  drafts?: PlayerDraft[];
  readyPlayers?: Player[];
}

export function migrateSetupState(
  persistedState: unknown,
  createInitialDrafts: () => PlayerDraft[]
) {
  const state = persistedState as SetupStoreStateSnapshot | undefined;
  const normalizedDrafts = (state?.drafts ?? createInitialDrafts()).map((draft, index) => {
    const fallbackAvatar = DEFAULT_SETUP_AVATARS[index] ?? DEFAULT_SETUP_AVATARS[0] ?? "robot";

    return {
      name: draft.name ?? "",
      buzzKey: draft.buzzKey ?? DEFAULT_SETUP_KEYS[index] ?? "KeyA",
      avatarId: draft.avatarId ?? fallbackAvatar,
      customAvatarDataUrl: draft.customAvatarDataUrl ?? null
    };
  });
  const normalizedReadyPlayers = (state?.readyPlayers ?? []).map((player, index) => {
    const fallbackAvatar = DEFAULT_SETUP_AVATARS[index] ?? DEFAULT_SETUP_AVATARS[0] ?? "robot";

    return {
      id: player.id ?? `player-${index + 1}`,
      name: player.name ?? "",
      buzzKey: player.buzzKey ?? DEFAULT_SETUP_KEYS[index] ?? "KeyA",
      avatarId: player.avatarId ?? fallbackAvatar,
      customAvatarDataUrl: player.customAvatarDataUrl ?? null,
      score: player.score ?? 0
    };
  });

  return {
    phase: state?.phase === "ready" ? "ready" : "editing",
    drafts: normalizedDrafts,
    readyPlayers: normalizedReadyPlayers
  };
}
