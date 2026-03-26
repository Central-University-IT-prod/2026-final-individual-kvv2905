import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  DEFAULT_SETUP_AVATARS,
  DEFAULT_SETUP_KEYS,
  normalizePlayerName,
  type BuiltInPlayerAvatarId,
  type Player,
  type PlayerBuzzKey,
  type PlayerDraft
} from "../entities/player/model";
import { migrateSetupState } from "./setup-store.migrate";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

type SetupPhase = "editing" | "ready";

interface SetupStoreState {
  phase: SetupPhase;
  drafts: PlayerDraft[];
  readyPlayers: Player[];
  setPlayerName: (index: number, value: string) => void;
  setPlayerBuzzKey: (index: number, buzzKey: PlayerBuzzKey) => void;
  setPlayerAvatar: (index: number, avatarId: BuiltInPlayerAvatarId) => void;
  setCustomPlayerAvatar: (index: number, imageDataUrl: string) => void;
  applyScoreDelta: (playerId: string, delta: number) => void;
  startGame: () => void;
  resetSetup: () => void;
}

function createInitialDrafts(): PlayerDraft[] {
  const fallbackAvatar = DEFAULT_SETUP_AVATARS[0];

  if (!fallbackAvatar) {
    throw new Error("Default avatar list cannot be empty");
  }

  return DEFAULT_SETUP_KEYS.map((buzzKey, index) => ({
    name: "",
    buzzKey,
    avatarId: DEFAULT_SETUP_AVATARS[index] ?? fallbackAvatar,
    customAvatarDataUrl: null
  }));
}

const initialDrafts = createInitialDrafts();

function toReadyPlayers(drafts: PlayerDraft[]): Player[] {
  return drafts.map((draft, index) => ({
    id: `player-${index + 1}`,
    name: normalizePlayerName(draft.name),
    buzzKey: draft.buzzKey,
    avatarId: draft.avatarId,
    customAvatarDataUrl: draft.customAvatarDataUrl,
    score: 0
  }));
}

export const useSetupStore = create<SetupStoreState>()(
  persist(
    (set) => ({
      phase: "editing",
      drafts: initialDrafts,
      readyPlayers: [],
      setPlayerName: (index, value) =>
        set((state) => ({
          phase: "editing",
          readyPlayers: [],
          drafts: state.drafts.map((draft, draftIndex) =>
            draftIndex === index ? { ...draft, name: value } : draft
          )
        })),
      setPlayerBuzzKey: (index, buzzKey) =>
        set((state) => ({
          phase: "editing",
          readyPlayers: [],
          drafts: state.drafts.map((draft, draftIndex) =>
            draftIndex === index ? { ...draft, buzzKey } : draft
          )
        })),
      setPlayerAvatar: (index, avatarId) =>
        set((state) => ({
          phase: "editing",
          readyPlayers: [],
          drafts: state.drafts.map((draft, draftIndex) =>
            draftIndex === index ? { ...draft, avatarId, customAvatarDataUrl: null } : draft
          )
        })),
      setCustomPlayerAvatar: (index, imageDataUrl) =>
        set((state) => ({
          phase: "editing",
          readyPlayers: [],
          drafts: state.drafts.map((draft, draftIndex) =>
            draftIndex === index
              ? {
                  ...draft,
                  avatarId: "custom",
                  customAvatarDataUrl: imageDataUrl
                }
              : draft
          )
        })),
      applyScoreDelta: (playerId, delta) =>
        set((state) => ({
          readyPlayers: state.readyPlayers.map((player) =>
            player.id === playerId ? { ...player, score: player.score + delta } : player
          )
        })),
      startGame: () =>
        set((state) => ({
          phase: "ready",
          readyPlayers: toReadyPlayers(state.drafts)
        })),
      resetSetup: () => ({
        phase: "editing",
        drafts: createInitialDrafts(),
        readyPlayers: []
      })
    }),
    {
      name: STORE_KEYS.setup,
      version: STORE_SCHEMA_VERSION,
      migrate: (persistedState) => migrateSetupState(persistedState, createInitialDrafts),
      storage: createJSONStorage(() => localStorage)
    }
  )
);
