import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  buildCatQuestionAssignments,
  buildSpecialQuestionMap,
  type CatQuestionContent,
  type CatQuestionAssignmentMap,
  type SpecialQuestionMap
} from "../entities/round/model";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

interface RoundOneStoreState {
  selectedQuestionId: string | null;
  playedQuestionIds: string[];
  chooserPlayerId: string;
  specialQuestionMap: SpecialQuestionMap;
  catQuestionMap: CatQuestionAssignmentMap;
  initializeSpecialQuestions: (
    questionIds: string[],
    catQuestionPool: CatQuestionContent[]
  ) => void;
  selectQuestion: (questionId: string) => void;
  setQuestionPlayed: (questionId: string, played: boolean) => void;
  clearSelectedQuestion: () => void;
  markSelectedQuestionAsPlayed: (nextChooserPlayerId?: string) => void;
  resetRoundOne: (initialChooserPlayerId?: string) => void;
}

export const useRoundOneStore = create<RoundOneStoreState>()(
  persist(
    (set, get) => ({
      selectedQuestionId: null,
      playedQuestionIds: [],
      chooserPlayerId: "player-1",
      specialQuestionMap: {},
      catQuestionMap: {},
      initializeSpecialQuestions: (questionIds, catQuestionPool) =>
        set((state) => {
          if (Object.keys(state.specialQuestionMap).length > 0) {
            return state;
          }

          const specialQuestionMap = buildSpecialQuestionMap(questionIds);
          const catQuestionMap = buildCatQuestionAssignments(specialQuestionMap, catQuestionPool);

          return {
            specialQuestionMap,
            catQuestionMap
          };
        }),
      selectQuestion: (questionId) =>
        set((state) => {
          if (state.playedQuestionIds.includes(questionId)) {
            return state;
          }

          return { selectedQuestionId: questionId };
        }),
      setQuestionPlayed: (questionId, played) =>
        set((state) => {
          const alreadyPlayed = state.playedQuestionIds.includes(questionId);

          if (played && !alreadyPlayed) {
            return {
              playedQuestionIds: [...state.playedQuestionIds, questionId]
            };
          }

          if (!played && alreadyPlayed) {
            return {
              playedQuestionIds: state.playedQuestionIds.filter((id) => id !== questionId)
            };
          }

          return state;
        }),
      clearSelectedQuestion: () =>
        set(() => ({
          selectedQuestionId: null
        })),
      markSelectedQuestionAsPlayed: (nextChooserPlayerId) => {
        const selectedQuestionId = get().selectedQuestionId;

        if (!selectedQuestionId) {
          return;
        }

        set((state) => {
          if (state.playedQuestionIds.includes(selectedQuestionId)) {
            return {
              selectedQuestionId: null,
              chooserPlayerId: nextChooserPlayerId ?? state.chooserPlayerId
            };
          }

          return {
            selectedQuestionId: null,
            chooserPlayerId: nextChooserPlayerId ?? state.chooserPlayerId,
            playedQuestionIds: [...state.playedQuestionIds, selectedQuestionId]
          };
        });
      },
      resetRoundOne: (initialChooserPlayerId = "player-1") =>
        set(() => ({
          chooserPlayerId: initialChooserPlayerId,
          selectedQuestionId: null,
          playedQuestionIds: [],
          specialQuestionMap: {},
          catQuestionMap: {}
        }))
    }),
    {
      name: STORE_KEYS.roundOne,
      version: STORE_SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage)
    }
  )
);
