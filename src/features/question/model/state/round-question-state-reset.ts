import type { RoundQuestionStateSetters } from "./use-round-question-state.types";

type ResetRoundQuestionStateParams = Pick<
  RoundQuestionStateSetters,
  | "setRemainingSeconds"
  | "setIsTimerRunning"
  | "setActiveResponderId"
  | "setFailedResponderIds"
  | "setAnswerValue"
  | "setAnswerError"
  | "setLastAnswerStatus"
  | "setIsQuestionResolved"
  | "setCatStage"
  | "setCatRecipientId"
  | "setCatStake"
  | "setCatAnswerValue"
  | "setCatAnswerError"
  | "setCatAnswerStatus"
  | "setAuctionStage"
  | "setAuctionTurnIndex"
  | "setAuctionHighestBid"
  | "setAuctionPassedPlayerIds"
  | "setAuctionBidValue"
  | "setAuctionBidError"
  | "setAuctionAnswerValue"
  | "setAuctionAnswerError"
  | "setAuctionAnswerStatus"
  | "setIsTimeoutSoundPlayed"
> & {
  timerSeconds: number;
};

export function resetRoundQuestionState({
  timerSeconds,
  setRemainingSeconds,
  setIsTimerRunning,
  setActiveResponderId,
  setFailedResponderIds,
  setAnswerValue,
  setAnswerError,
  setLastAnswerStatus,
  setIsQuestionResolved,
  setCatStage,
  setCatRecipientId,
  setCatStake,
  setCatAnswerValue,
  setCatAnswerError,
  setCatAnswerStatus,
  setAuctionStage,
  setAuctionTurnIndex,
  setAuctionHighestBid,
  setAuctionPassedPlayerIds,
  setAuctionBidValue,
  setAuctionBidError,
  setAuctionAnswerValue,
  setAuctionAnswerError,
  setAuctionAnswerStatus,
  setIsTimeoutSoundPlayed
}: ResetRoundQuestionStateParams): void {
  setRemainingSeconds(timerSeconds);
  setIsTimerRunning(false);
  setActiveResponderId(null);
  setFailedResponderIds([]);
  setAnswerValue("");
  setAnswerError(null);
  setLastAnswerStatus("idle");
  setIsQuestionResolved(false);
  setCatStage("transfer");
  setCatRecipientId(null);
  setCatStake(null);
  setCatAnswerValue("");
  setCatAnswerError(null);
  setCatAnswerStatus("idle");
  setAuctionStage("bidding");
  setAuctionTurnIndex(0);
  setAuctionHighestBid(null);
  setAuctionPassedPlayerIds([]);
  setAuctionBidValue("");
  setAuctionBidError(null);
  setAuctionAnswerValue("");
  setAuctionAnswerError(null);
  setAuctionAnswerStatus("idle");
  setIsTimeoutSoundPlayed(false);
}
