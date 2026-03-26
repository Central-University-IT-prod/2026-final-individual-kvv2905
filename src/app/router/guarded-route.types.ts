export type GuardedRouteId =
  | "setup"
  | "roundOneBoard"
  | "roundOneQuestion"
  | "roundOneSummary"
  | "roundTwoBoard"
  | "roundTwoQuestion"
  | "roundTwoSummary"
  | "finalEntry"
  | "finalPlay"
  | "result"
  | "stats"
  | "dev"
  | "notFound";

export interface GuardContext {
  hasReadyPlayers: boolean;
  isRoundOneFinished: boolean;
  isRoundTwoFinished: boolean;
  roundOneSelectedQuestionId: string | null;
  roundTwoSelectedQuestionId: string | null;
  isFinalStarted: boolean;
  isFinalComplete: boolean;
  canShowResultWithoutFinal: boolean;
  activeQuestionPath: string | null;
}
