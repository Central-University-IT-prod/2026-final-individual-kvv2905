import { useMemo } from "react";
import type { CatQuestionContent } from "../../../../entities/round/model";
import type { AuctionBid } from "../auction-question";
import type { AnswerStatus, AuctionStage, CatStage, RoundQuestionLookup } from "../core";
import { resolveRevealFlags } from "./use-round-question-page-reveal";
import {
  resolveAuctionMinBidForTurn,
  resolveCanCloseQuestion
} from "./use-round-question-page-resolvers";

interface UseRoundQuestionPageResolutionParams {
  selectedQuestion: RoundQuestionLookup | null;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  isNormalQuestion: boolean;
  catQuestion: CatQuestionContent | null;
  auctionTurnPlayerScore: number | null;
  auctionHighestBid: AuctionBid | null;
  catStage: CatStage;
  auctionStage: AuctionStage;
  isQuestionResolved: boolean;
  remainingSeconds: number;
  activeResponderId: string | null;
  lastAnswerStatus: AnswerStatus;
  failedResponderCount: number;
  playersCount: number;
  catAnswerStatus: AnswerStatus;
  auctionAnswerStatus: AnswerStatus;
}

interface RoundQuestionPageResolutionData {
  canCloseQuestion: boolean;
  shouldRevealCorrectAnswer: boolean;
  shouldRevealCatCorrectAnswer: boolean;
  shouldRevealAuctionCorrectAnswer: boolean;
  auctionMinBidForTurn: number | null;
}

export function useRoundQuestionPageResolution({
  selectedQuestion,
  isCatQuestion,
  isAuctionQuestion,
  isNormalQuestion,
  catQuestion,
  auctionTurnPlayerScore,
  auctionHighestBid,
  catStage,
  auctionStage,
  isQuestionResolved,
  remainingSeconds,
  activeResponderId,
  lastAnswerStatus,
  failedResponderCount,
  playersCount,
  catAnswerStatus,
  auctionAnswerStatus
}: UseRoundQuestionPageResolutionParams): RoundQuestionPageResolutionData {
  const canCloseQuestion = useMemo(
    () =>
      resolveCanCloseQuestion({
        isCatQuestion,
        isAuctionQuestion,
        catStage,
        hasCatQuestion: Boolean(catQuestion),
        auctionStage,
        isQuestionResolved,
        remainingSeconds,
        activeResponderId
      }),
    [
      activeResponderId,
      auctionStage,
      catQuestion,
      catStage,
      isAuctionQuestion,
      isCatQuestion,
      isQuestionResolved,
      remainingSeconds
    ]
  );
  const {
    shouldRevealCorrectAnswer,
    shouldRevealCatCorrectAnswer,
    shouldRevealAuctionCorrectAnswer
  } = resolveRevealFlags({
    isNormalQuestion,
    isCatQuestion,
    isAuctionQuestion,
    isQuestionResolved,
    lastAnswerStatus,
    failedResponderCount,
    playersCount,
    remainingSeconds,
    activeResponderId,
    catStage,
    catAnswerStatus,
    hasCatQuestion: Boolean(catQuestion),
    auctionStage,
    auctionAnswerStatus,
    hasAuctionBid: Boolean(auctionHighestBid)
  });

  const auctionMinBidForTurn = useMemo(
    () =>
      resolveAuctionMinBidForTurn({
        selectedQuestionCost: selectedQuestion?.question.cost ?? null,
        auctionTurnPlayerScore,
        auctionHighestBid
      }),
    [auctionTurnPlayerScore, selectedQuestion?.question.cost, auctionHighestBid]
  );

  return {
    canCloseQuestion,
    shouldRevealCorrectAnswer,
    shouldRevealCatCorrectAnswer,
    shouldRevealAuctionCorrectAnswer,
    auctionMinBidForTurn
  };
}
