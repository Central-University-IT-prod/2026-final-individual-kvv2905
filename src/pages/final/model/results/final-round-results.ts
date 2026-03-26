import type { Player } from "../../../../entities/player/model";
import {
  isFinalRoundAnswerCorrect,
  type FinalRoundLocalizedContent
} from "../../../../entities/round/model";

export interface FinalResult {
  player: Player;
  bet: number;
  answer: string;
  scoreDelta: number;
}

export function buildFinalResults(
  participants: Player[],
  bets: Partial<Record<string, number>>,
  answers: Partial<Record<string, string>>,
  finalRoundSource?: FinalRoundLocalizedContent
): FinalResult[] {
  return participants.map((player) => {
    const bet = bets[player.id] ?? 0;
    const answer = answers[player.id] ?? "";
    const isCorrect = isFinalRoundAnswerCorrect(answer, finalRoundSource);
    const scoreDelta = isCorrect ? bet : -bet;

    return {
      player,
      bet,
      answer,
      scoreDelta
    };
  });
}
