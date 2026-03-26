import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

export type FinalStage = "idle" | "bets" | "answers" | "reveal" | "complete";

interface FinalStoreState {
  stage: FinalStage;
  participantIds: string[];
  currentBetIndex: number;
  currentAnswerIndex: number;
  bets: Partial<Record<string, number>>;
  answers: Partial<Record<string, string>>;
  isAnswerRunning: boolean;
  answerRemainingSeconds: number;
  scoresApplied: boolean;
  startFinal: (participantIds: string[]) => void;
  submitBetForCurrentPlayer: (amount: number) => void;
  startAnswerForCurrentPlayer: () => void;
  tickAnswerTimer: () => void;
  stopAnswerTimer: () => void;
  submitAnswerForCurrentPlayer: (answer: string) => void;
  markScoresApplied: () => void;
  resetFinal: () => void;
}

export const FINAL_ANSWER_SECONDS = 60;

function createFinalRoundStateBase() {
  return {
    currentBetIndex: 0,
    currentAnswerIndex: 0,
    bets: {},
    answers: {},
    isAnswerRunning: false,
    answerRemainingSeconds: FINAL_ANSWER_SECONDS,
    scoresApplied: false
  };
}

function createInitialFinalState() {
  return {
    stage: "idle" as FinalStage,
    participantIds: [],
    ...createFinalRoundStateBase()
  };
}

function createStartedFinalState(participantIds: string[]) {
  return {
    stage: (participantIds.length > 0 ? "bets" : "complete") as FinalStage,
    participantIds,
    ...createFinalRoundStateBase()
  };
}

export const useFinalStore = create<FinalStoreState>()(
  persist(
    (set) => ({
      ...createInitialFinalState(),
      startFinal: (participantIds) => set(() => createStartedFinalState(participantIds)),
      submitBetForCurrentPlayer: (amount) =>
        set((state) => {
          if (state.stage !== "bets") {
            return state;
          }
          const playerId = state.participantIds[state.currentBetIndex];
          if (!playerId) {
            return state;
          }
          const nextIndex = state.currentBetIndex + 1;
          const isLastBet = nextIndex >= state.participantIds.length;
          return {
            bets: {
              ...state.bets,
              [playerId]: amount
            },
            currentBetIndex: nextIndex,
            stage: isLastBet ? "answers" : state.stage
          };
        }),
      startAnswerForCurrentPlayer: () =>
        set((state) => {
          if (state.stage !== "answers") {
            return state;
          }
          return {
            isAnswerRunning: true,
            answerRemainingSeconds: FINAL_ANSWER_SECONDS
          };
        }),
      tickAnswerTimer: () =>
        set((state) => {
          if (state.stage !== "answers" || !state.isAnswerRunning) {
            return state;
          }
          return {
            answerRemainingSeconds: Math.max(state.answerRemainingSeconds - 1, 0)
          };
        }),
      stopAnswerTimer: () =>
        set((state) => ({
          ...state,
          isAnswerRunning: false
        })),
      submitAnswerForCurrentPlayer: (answer) =>
        set((state) => {
          if (state.stage !== "answers") {
            return state;
          }
          const playerId = state.participantIds[state.currentAnswerIndex];
          if (!playerId) {
            return state;
          }
          const nextIndex = state.currentAnswerIndex + 1;
          const isLastAnswer = nextIndex >= state.participantIds.length;
          return {
            answers: {
              ...state.answers,
              [playerId]: answer.trim()
            },
            currentAnswerIndex: nextIndex,
            isAnswerRunning: false,
            answerRemainingSeconds: FINAL_ANSWER_SECONDS,
            stage: isLastAnswer ? "reveal" : state.stage
          };
        }),
      markScoresApplied: () =>
        set((state) => ({
          ...state,
          scoresApplied: true,
          stage: "complete"
        })),
      resetFinal: () => set(() => createInitialFinalState())
    }),
    {
      name: STORE_KEYS.final,
      version: STORE_SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage)
    }
  )
);
