import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { QuestionPackData } from "../entities/round/model";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

export const BUILT_IN_QUESTION_PACK_ID = "builtin";

export interface StoredQuestionPack {
  id: string;
  name: string;
  importedAt: string;
  data: QuestionPackData;
}

interface QuestionPackStoreState {
  activePackId: string;
  packs: StoredQuestionPack[];
  setActivePackId: (packId: string) => void;
  addImportedPack: (name: string, data: QuestionPackData) => string;
  removePack: (packId: string) => void;
}

export function getActiveStoredPack(state: Pick<QuestionPackStoreState, "activePackId" | "packs">) {
  if (state.activePackId === BUILT_IN_QUESTION_PACK_ID) {
    return null;
  }

  return state.packs.find((pack) => pack.id === state.activePackId) ?? null;
}

export const useQuestionPackStore = create<QuestionPackStoreState>()(
  persist(
    (set) => ({
      activePackId: BUILT_IN_QUESTION_PACK_ID,
      packs: [],
      setActivePackId: (packId) =>
        set((state) => {
          if (packId === BUILT_IN_QUESTION_PACK_ID) {
            return {
              activePackId: BUILT_IN_QUESTION_PACK_ID
            };
          }

          const hasPack = state.packs.some((pack) => pack.id === packId);

          return {
            activePackId: hasPack ? packId : BUILT_IN_QUESTION_PACK_ID
          };
        }),
      addImportedPack: (name, data) => {
        const packId = `pack-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const normalizedName = name.trim();

        set((state) => ({
          activePackId: packId,
          packs: [
            {
              id: packId,
              name: normalizedName.length > 0 ? normalizedName : `Pack ${state.packs.length + 1}`,
              importedAt: new Date().toISOString(),
              data
            },
            ...state.packs
          ]
        }));

        return packId;
      },
      removePack: (packId) =>
        set((state) => {
          const nextPacks = state.packs.filter((pack) => pack.id !== packId);
          const isRemovedPackActive = state.activePackId === packId;

          return {
            packs: nextPacks,
            activePackId: isRemovedPackActive ? BUILT_IN_QUESTION_PACK_ID : state.activePackId
          };
        })
    }),
    {
      name: STORE_KEYS.questionPacks,
      version: STORE_SCHEMA_VERSION,
      migrate: (persistedState) => {
        const state = persistedState as Partial<QuestionPackStoreState> | undefined;
        const packs = (state?.packs ?? []).map((pack) => ({
          id: pack.id ?? `pack-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: pack.name ?? "Imported pack",
          importedAt: pack.importedAt ?? new Date().toISOString(),
          data: pack.data as QuestionPackData
        }));

        const activePackId = state?.activePackId ?? BUILT_IN_QUESTION_PACK_ID;
        const hasActivePack =
          activePackId === BUILT_IN_QUESTION_PACK_ID ||
          packs.some((pack) => pack.id === activePackId);

        return {
          packs,
          activePackId: hasActivePack ? activePackId : BUILT_IN_QUESTION_PACK_ID
        };
      },
      storage: createJSONStorage(() => localStorage)
    }
  )
);
