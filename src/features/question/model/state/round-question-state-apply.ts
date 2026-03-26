import type { RoundQuestionProgress } from "../core";
import type { RoundQuestionStateSetters } from "./use-round-question-state.types";

type ApplyPersistedRoundQuestionStateParams = Pick<
  RoundQuestionStateSetters,
  | "setRemainingSeconds"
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
  | "setIsTimerRunning"
  | "setIsTimeoutSoundPlayed"
> & {
  persistedProgress: RoundQuestionProgress;
};

export function applyPersistedRoundQuestionState({
  persistedProgress,
  setRemainingSeconds,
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
  setIsTimerRunning,
  setIsTimeoutSoundPlayed
}: ApplyPersistedRoundQuestionStateParams): void {
  setRemainingSeconds(persistedProgress.remainingSeconds);
  setActiveResponderId(persistedProgress.activeResponderId);
  setFailedResponderIds(persistedProgress.failedResponderIds);
  setAnswerValue(persistedProgress.answerValue);
  setAnswerError(null);
  setLastAnswerStatus(persistedProgress.lastAnswerStatus);
  setIsQuestionResolved(persistedProgress.isQuestionResolved);
  setCatStage(persistedProgress.catStage);
  setCatRecipientId(persistedProgress.catRecipientId);
  setCatStake(persistedProgress.catStake);
  setCatAnswerValue(persistedProgress.catAnswerValue);
  setCatAnswerError(null);
  setCatAnswerStatus(persistedProgress.catAnswerStatus);
  setAuctionStage(persistedProgress.auctionStage);
  setAuctionTurnIndex(persistedProgress.auctionTurnIndex);
  setAuctionHighestBid(persistedProgress.auctionHighestBid);
  setAuctionPassedPlayerIds(persistedProgress.auctionPassedPlayerIds);
  setAuctionBidValue(persistedProgress.auctionBidValue);
  setAuctionBidError(null);
  setAuctionAnswerValue(persistedProgress.auctionAnswerValue);
  setAuctionAnswerError(null);
  setAuctionAnswerStatus(persistedProgress.auctionAnswerStatus);
  setIsTimerRunning(false);
  setIsTimeoutSoundPlayed(false);
}
