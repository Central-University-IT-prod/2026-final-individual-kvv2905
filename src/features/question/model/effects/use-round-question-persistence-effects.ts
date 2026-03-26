import { useEffect } from "react";
import { clearQuestionProgress, loadQuestionProgress, saveQuestionProgress } from "../state";
import type { RoundQuestionProgress } from "../core";
import type { UseRoundQuestionEffectsParams } from "./round-question-effects.types";

type UseRoundQuestionPersistenceEffectsParams = Pick<
  UseRoundQuestionEffectsParams,
  | "persistKey"
  | "selectedQuestionId"
  | "isProgressHydrated"
  | "remainingSeconds"
  | "activeResponderId"
  | "failedResponderIds"
  | "answerValue"
  | "lastAnswerStatus"
  | "isQuestionResolved"
  | "catStage"
  | "catRecipientId"
  | "catStake"
  | "catAnswerValue"
  | "catAnswerStatus"
  | "auctionStage"
  | "auctionTurnIndex"
  | "auctionHighestBid"
  | "auctionPassedPlayerIds"
  | "auctionBidValue"
  | "auctionAnswerValue"
  | "auctionAnswerStatus"
  | "setIsProgressHydrated"
  | "applyPersistedProgress"
  | "resetQuestionProgressState"
>;

export function useRoundQuestionPersistenceEffects({
  persistKey,
  selectedQuestionId,
  isProgressHydrated,
  remainingSeconds,
  activeResponderId,
  failedResponderIds,
  answerValue,
  lastAnswerStatus,
  isQuestionResolved,
  catStage,
  catRecipientId,
  catStake,
  catAnswerValue,
  catAnswerStatus,
  auctionStage,
  auctionTurnIndex,
  auctionHighestBid,
  auctionPassedPlayerIds,
  auctionBidValue,
  auctionAnswerValue,
  auctionAnswerStatus,
  setIsProgressHydrated,
  applyPersistedProgress,
  resetQuestionProgressState
}: UseRoundQuestionPersistenceEffectsParams): void {
  useEffect(() => {
    setIsProgressHydrated(false);

    if (!selectedQuestionId) {
      resetQuestionProgressState();
      clearQuestionProgress(persistKey);
      return;
    }

    const persistedProgress = loadQuestionProgress<RoundQuestionProgress>(
      persistKey,
      selectedQuestionId
    );

    if (!persistedProgress) {
      resetQuestionProgressState();
      setIsProgressHydrated(true);
      return;
    }

    applyPersistedProgress(persistedProgress);
    setIsProgressHydrated(true);
  }, [
    applyPersistedProgress,
    persistKey,
    resetQuestionProgressState,
    selectedQuestionId,
    setIsProgressHydrated
  ]);

  useEffect(() => {
    if (!selectedQuestionId || !isProgressHydrated) {
      return;
    }

    saveQuestionProgress<RoundQuestionProgress>(persistKey, selectedQuestionId, {
      remainingSeconds,
      activeResponderId,
      failedResponderIds,
      answerValue,
      lastAnswerStatus,
      isQuestionResolved,
      catStage,
      catRecipientId,
      catStake,
      catAnswerValue,
      catAnswerStatus,
      auctionStage,
      auctionTurnIndex,
      auctionHighestBid,
      auctionPassedPlayerIds,
      auctionBidValue,
      auctionAnswerValue,
      auctionAnswerStatus
    });
  }, [
    activeResponderId,
    answerValue,
    auctionAnswerStatus,
    auctionAnswerValue,
    auctionBidValue,
    auctionHighestBid,
    auctionPassedPlayerIds,
    auctionStage,
    auctionTurnIndex,
    catAnswerStatus,
    catAnswerValue,
    catRecipientId,
    catStage,
    catStake,
    failedResponderIds,
    isProgressHydrated,
    isQuestionResolved,
    lastAnswerStatus,
    persistKey,
    remainingSeconds,
    selectedQuestionId
  ]);
}
