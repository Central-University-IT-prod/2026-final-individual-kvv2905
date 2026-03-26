import { useMemo } from "react";
import type { Player } from "../../../../entities/player/model";
import type {
  CatQuestionAssignmentMap,
  CatQuestionContent,
  SpecialQuestionMap
} from "../../../../entities/round/model";
import type { AppLanguage } from "../../../../store/preferences-store";
import type { AuctionBid } from "../auction-question";
import type { AnswerStatus, AuctionStage, CatStage, RoundQuestionLookup } from "../core";
import type { RoundQuestionPageTemplateProps } from "../core";
import { useRoundQuestionPageParticipants } from "./use-round-question-page-participants";
import { useRoundQuestionPageResolution } from "./use-round-question-page-resolution";
import { resolveSpecialQuestionType } from "./use-round-question-page-resolvers";

interface UseRoundQuestionPageComputedParams {
  findQuestionById: RoundQuestionPageTemplateProps["findQuestionById"];
  selectedQuestionId: string | null;
  specialQuestionMap: SpecialQuestionMap;
  chooserPlayerId: string | null;
  catQuestionMap: CatQuestionAssignmentMap;
  localizeCatQuestion: RoundQuestionPageTemplateProps["localizeCatQuestion"];
  language: AppLanguage;
  players: Player[];
  activeResponderId: string | null;
  catRecipientId: string | null;
  auctionTurnIndex: number;
  auctionHighestBid: AuctionBid | null;
  catStage: CatStage;
  auctionStage: AuctionStage;
  isQuestionResolved: boolean;
  remainingSeconds: number;
  lastAnswerStatus: AnswerStatus;
  failedResponderCount: number;
  catAnswerStatus: AnswerStatus;
  auctionAnswerStatus: AnswerStatus;
}

export interface RoundQuestionPageComputedData {
  selectedQuestion: RoundQuestionLookup | null;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  isNormalQuestion: boolean;
  chooserPlayer: Player | null;
  catQuestion: CatQuestionContent | null;
  activeResponder: Player | null;
  catRecipient: Player | null;
  auctionTurnPlayer: Player | null;
  auctionResponder: Player | null;
  availableCatRecipients: Player[];
  canCloseQuestion: boolean;
  shouldRevealCorrectAnswer: boolean;
  shouldRevealCatCorrectAnswer: boolean;
  shouldRevealAuctionCorrectAnswer: boolean;
  auctionMinBidForTurn: number | null;
}

export function useRoundQuestionPageComputed({
  findQuestionById,
  selectedQuestionId,
  specialQuestionMap,
  chooserPlayerId,
  catQuestionMap,
  localizeCatQuestion,
  language,
  players,
  activeResponderId,
  catRecipientId,
  auctionTurnIndex,
  auctionHighestBid,
  catStage,
  auctionStage,
  isQuestionResolved,
  remainingSeconds,
  lastAnswerStatus,
  failedResponderCount,
  catAnswerStatus,
  auctionAnswerStatus
}: UseRoundQuestionPageComputedParams): RoundQuestionPageComputedData {
  const selectedQuestion = useMemo(
    () => findQuestionById(selectedQuestionId, language),
    [findQuestionById, language, selectedQuestionId]
  );
  const specialQuestionType = resolveSpecialQuestionType(selectedQuestionId, specialQuestionMap);
  const isCatQuestion = specialQuestionType === "cat";
  const isAuctionQuestion = specialQuestionType === "auction";
  const isNormalQuestion = !isCatQuestion && !isAuctionQuestion;

  const participants = useRoundQuestionPageParticipants({
    players,
    chooserPlayerId,
    selectedQuestionId,
    catQuestionMap,
    localizeCatQuestion,
    language,
    activeResponderId,
    catRecipientId,
    auctionTurnIndex,
    auctionHighestBidPlayerId: auctionHighestBid?.playerId ?? null
  });
  const resolution = useRoundQuestionPageResolution({
    selectedQuestion,
    isCatQuestion,
    isAuctionQuestion,
    isNormalQuestion,
    catQuestion: participants.catQuestion,
    auctionTurnPlayerScore: participants.auctionTurnPlayer?.score ?? null,
    auctionHighestBid,
    catStage,
    auctionStage,
    isQuestionResolved,
    remainingSeconds,
    activeResponderId,
    lastAnswerStatus,
    failedResponderCount,
    playersCount: players.length,
    catAnswerStatus,
    auctionAnswerStatus
  });

  return {
    selectedQuestion,
    isCatQuestion,
    isAuctionQuestion,
    isNormalQuestion,
    chooserPlayer: participants.chooserPlayer,
    catQuestion: participants.catQuestion,
    activeResponder: participants.activeResponder,
    catRecipient: participants.catRecipient,
    auctionTurnPlayer: participants.auctionTurnPlayer,
    auctionResponder: participants.auctionResponder,
    availableCatRecipients: participants.availableCatRecipients,
    canCloseQuestion: resolution.canCloseQuestion,
    shouldRevealCorrectAnswer: resolution.shouldRevealCorrectAnswer,
    shouldRevealCatCorrectAnswer: resolution.shouldRevealCatCorrectAnswer,
    shouldRevealAuctionCorrectAnswer: resolution.shouldRevealAuctionCorrectAnswer,
    auctionMinBidForTurn: resolution.auctionMinBidForTurn
  };
}
