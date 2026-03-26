import type { FinalResult } from "./final-round-results";

interface ApplyFinalResultsParams {
  scoresApplied: boolean;
  finalResults: FinalResult[];
  applyScoreDelta: (playerId: string, delta: number) => void;
  markScoresApplied: () => void;
  emitWinSound: () => void;
  navigateToResult: () => void;
}

export function applyFinalResults({
  scoresApplied,
  finalResults,
  applyScoreDelta,
  markScoresApplied,
  emitWinSound,
  navigateToResult
}: ApplyFinalResultsParams): void {
  if (!scoresApplied) {
    for (const result of finalResults) {
      applyScoreDelta(result.player.id, result.scoreDelta);
    }

    markScoresApplied();
  }

  emitWinSound();
  navigateToResult();
}
