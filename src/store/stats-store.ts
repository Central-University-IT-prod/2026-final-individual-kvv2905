import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Player, PlayerAvatarId } from "../entities/player/model";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

export interface GameHistoryEntry {
  id: string;
  playedAt: string;
  winnerNames: string[];
  scores: Array<{
    playerId: string;
    playerName: string;
    avatarId: PlayerAvatarId;
    customAvatarDataUrl: string | null;
    score: number;
  }>;
}

interface StatsStoreState {
  gamesPlayed: number;
  totalWinsByPlayerName: Record<string, number>;
  history: GameHistoryEntry[];
  lastResultSignature: string | null;
  recordGame: (players: Player[]) => void;
  clearStats: () => void;
}

function buildSignature(players: Player[]): string {
  return players
    .map((player) => `${player.id}:${player.score}`)
    .sort()
    .join("|");
}

export const useStatsStore = create<StatsStoreState>()(
  persist(
    (set) => ({
      gamesPlayed: 0,
      totalWinsByPlayerName: {},
      history: [],
      lastResultSignature: null,
      recordGame: (players) =>
        set((state) => {
          if (players.length === 0) {
            return state;
          }

          const signature = buildSignature(players);

          if (signature === state.lastResultSignature) {
            return state;
          }

          const sortedByScore = [...players].sort((left, right) => right.score - left.score);
          const winnerScore = sortedByScore[0]?.score ?? 0;
          const winnerNames = sortedByScore
            .filter((player) => player.score === winnerScore)
            .map((player) => player.name);
          const nextWinsByPlayerName = { ...state.totalWinsByPlayerName };

          for (const winnerName of winnerNames) {
            nextWinsByPlayerName[winnerName] = (nextWinsByPlayerName[winnerName] ?? 0) + 1;
          }

          const historyEntry: GameHistoryEntry = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            playedAt: new Date().toISOString(),
            winnerNames,
            scores: sortedByScore.map((player) => ({
              playerId: player.id,
              playerName: player.name,
              avatarId: player.avatarId,
              customAvatarDataUrl: player.customAvatarDataUrl,
              score: player.score
            }))
          };

          return {
            gamesPlayed: state.gamesPlayed + 1,
            totalWinsByPlayerName: nextWinsByPlayerName,
            history: [historyEntry, ...state.history].slice(0, 50),
            lastResultSignature: signature
          };
        }),
      clearStats: () => ({
        gamesPlayed: 0,
        totalWinsByPlayerName: {},
        history: [],
        lastResultSignature: null
      })
    }),
    {
      name: STORE_KEYS.stats,
      version: STORE_SCHEMA_VERSION,
      migrate: (persistedState) => {
        const state = persistedState as Partial<StatsStoreState> | undefined;

        return {
          gamesPlayed: state?.gamesPlayed ?? 0,
          totalWinsByPlayerName: state?.totalWinsByPlayerName ?? {},
          history: (state?.history ?? []).map((entry) => ({
            ...entry,
            scores: entry.scores.map((score) => ({
              ...score,
              customAvatarDataUrl: score.customAvatarDataUrl ?? null
            }))
          })),
          lastResultSignature: state?.lastResultSignature ?? null
        };
      },
      storage: createJSONStorage(() => localStorage)
    }
  )
);
