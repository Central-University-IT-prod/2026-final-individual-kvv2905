import { useCallback, useState } from "react";
import type { AuctionBid } from "../auction-question";
import { applyPersistedRoundQuestionState } from "./round-question-state-apply";
import { resetRoundQuestionState } from "./round-question-state-reset";
import type { AnswerStatus, AuctionStage, CatStage } from "../core";
import type { RoundQuestionProgress } from "../core";
import type { RoundQuestionState } from "./use-round-question-state.types";

export function useRoundQuestionState(timerSeconds: number): RoundQuestionState {
  const [remainingSeconds, setRemainingSeconds] = useState(timerSeconds);
  const [activeResponderId, setActiveResponderId] = useState<string | null>(null);
  const [failedResponderIds, setFailedResponderIds] = useState<string[]>([]);
  const [answerValue, setAnswerValue] = useState("");
  const [answerError, setAnswerError] = useState<string | null>(null);
  const [lastAnswerStatus, setLastAnswerStatus] = useState<AnswerStatus>("idle");
  const [isQuestionResolved, setIsQuestionResolved] = useState(false);
  const [catStage, setCatStage] = useState<CatStage>("transfer");
  const [catRecipientId, setCatRecipientId] = useState<string | null>(null);
  const [catStake, setCatStake] = useState<number | null>(null);
  const [catAnswerValue, setCatAnswerValue] = useState("");
  const [catAnswerError, setCatAnswerError] = useState<string | null>(null);
  const [catAnswerStatus, setCatAnswerStatus] = useState<AnswerStatus>("idle");
  const [auctionStage, setAuctionStage] = useState<AuctionStage>("bidding");
  const [auctionTurnIndex, setAuctionTurnIndex] = useState(0);
  const [auctionHighestBid, setAuctionHighestBid] = useState<AuctionBid | null>(null);
  const [auctionPassedPlayerIds, setAuctionPassedPlayerIds] = useState<string[]>([]);
  const [auctionBidValue, setAuctionBidValue] = useState("");
  const [auctionBidError, setAuctionBidError] = useState<string | null>(null);
  const [auctionAnswerValue, setAuctionAnswerValue] = useState("");
  const [auctionAnswerError, setAuctionAnswerError] = useState<string | null>(null);
  const [auctionAnswerStatus, setAuctionAnswerStatus] = useState<AnswerStatus>("idle");
  const [isProgressHydrated, setIsProgressHydrated] = useState(false);
  const [isTimeoutSoundPlayed, setIsTimeoutSoundPlayed] = useState(false);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const resetQuestionProgressState = useCallback((): void => {
    resetRoundQuestionState({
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
    });
  }, [timerSeconds]);

  const applyPersistedProgress = useCallback((persistedProgress: RoundQuestionProgress): void => {
    applyPersistedRoundQuestionState({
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
    });
  }, []);

  return {
    timerSeconds,
    remainingSeconds,
    activeResponderId,
    failedResponderIds,
    answerValue,
    answerError,
    lastAnswerStatus,
    isQuestionResolved,
    catStage,
    catRecipientId,
    catStake,
    catAnswerValue,
    catAnswerError,
    catAnswerStatus,
    auctionStage,
    auctionTurnIndex,
    auctionHighestBid,
    auctionPassedPlayerIds,
    auctionBidValue,
    auctionBidError,
    auctionAnswerValue,
    auctionAnswerError,
    auctionAnswerStatus,
    isProgressHydrated,
    isTimeoutSoundPlayed,
    isTimerRunning,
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
    setIsProgressHydrated,
    setIsTimeoutSoundPlayed,
    setIsTimerRunning,
    resetQuestionProgressState,
    applyPersistedProgress
  };
}
