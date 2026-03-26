import type { FormEvent } from "react";
import type { Player } from "../../../../entities/player/model";
import type { CatQuestionContent } from "../../../../entities/round/model";
import type { SoundEvent } from "../../../media/lib/game-sounds";
import {
  createAuctionQuestionHandlers,
  createCatQuestionHandlers,
  createNormalQuestionHandlers
} from "../core";
import type { RoundQuestionPageTemplateProps } from "../core";
import type { RoundQuestionLookup } from "../core";
import type { TranslateFn } from "../core";
import type { RoundQuestionState } from "../state";

interface UseRoundQuestionPageHandlersParams {
  tr: TranslateFn;
  timerSeconds: number;
  players: Player[];
  selectedQuestion: RoundQuestionLookup | null;
  isNormalQuestion: boolean;
  activeResponder: Player | null;
  catQuestion: CatQuestionContent | null;
  catRecipient: Player | null;
  auctionTurnPlayer: Player | null;
  auctionResponder: Player | null;
  applyScoreDelta: (playerId: string, scoreDelta: number) => void;
  isAnswerCorrect: RoundQuestionPageTemplateProps["isAnswerCorrect"];
  emitSound: (event: SoundEvent) => void;
  onFinishQuestion: (nextChooserPlayerId?: string) => void;
  state: RoundQuestionState;
}

export interface RoundQuestionPageHandlers {
  onResetResponder: () => void;
  onSubmitAnswer: (event: FormEvent<HTMLFormElement>) => void;
  onSelectCatRecipient: (playerId: string) => void;
  onSelectCatStake: (stake: number) => void;
  onSubmitCatAnswer: (event: FormEvent<HTMLFormElement>) => void;
  onSubmitAuctionBid: (event: FormEvent<HTMLFormElement>) => void;
  onPassAuctionTurn: () => void;
  onSubmitAuctionAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export function useRoundQuestionPageHandlers({
  tr,
  timerSeconds,
  players,
  selectedQuestion,
  isNormalQuestion,
  activeResponder,
  catQuestion,
  catRecipient,
  auctionTurnPlayer,
  auctionResponder,
  applyScoreDelta,
  isAnswerCorrect,
  emitSound,
  onFinishQuestion,
  state
}: UseRoundQuestionPageHandlersParams): RoundQuestionPageHandlers {
  const { onResetResponder, onSubmitAnswer } = createNormalQuestionHandlers({
    tr,
    timerSeconds,
    players,
    selectedQuestion,
    isNormalQuestion,
    isQuestionResolved: state.isQuestionResolved,
    activeResponder,
    failedResponderIds: state.failedResponderIds,
    answerValue: state.answerValue,
    applyScoreDelta,
    isAnswerCorrect,
    emitSound,
    onFinishQuestion,
    setRemainingSeconds: state.setRemainingSeconds,
    setIsTimerRunning: state.setIsTimerRunning,
    setActiveResponderId: state.setActiveResponderId,
    setFailedResponderIds: state.setFailedResponderIds,
    setAnswerValue: state.setAnswerValue,
    setAnswerError: state.setAnswerError,
    setLastAnswerStatus: state.setLastAnswerStatus,
    setIsQuestionResolved: state.setIsQuestionResolved
  });
  const { onSelectCatRecipient, onSelectCatStake, onSubmitCatAnswer } = createCatQuestionHandlers({
    tr,
    catQuestion,
    catStage: state.catStage,
    catRecipient,
    catRecipientId: state.catRecipientId,
    catStake: state.catStake,
    catAnswerValue: state.catAnswerValue,
    applyScoreDelta,
    isAnswerCorrect,
    emitSound,
    onFinishQuestion,
    setCatRecipientId: state.setCatRecipientId,
    setCatStake: state.setCatStake,
    setCatStage: state.setCatStage,
    setCatAnswerError: state.setCatAnswerError,
    setCatAnswerStatus: state.setCatAnswerStatus
  });
  const { onSubmitAuctionBid, onPassAuctionTurn, onSubmitAuctionAnswer } =
    createAuctionQuestionHandlers({
      tr,
      players,
      selectedQuestion,
      auctionStage: state.auctionStage,
      auctionTurnPlayer,
      auctionTurnIndex: state.auctionTurnIndex,
      auctionHighestBid: state.auctionHighestBid,
      auctionPassedPlayerIds: state.auctionPassedPlayerIds,
      auctionBidValue: state.auctionBidValue,
      auctionAnswerValue: state.auctionAnswerValue,
      auctionResponder,
      applyScoreDelta,
      isAnswerCorrect,
      emitSound,
      onFinishQuestion,
      setAuctionStage: state.setAuctionStage,
      setAuctionTurnIndex: state.setAuctionTurnIndex,
      setAuctionHighestBid: state.setAuctionHighestBid,
      setAuctionPassedPlayerIds: state.setAuctionPassedPlayerIds,
      setAuctionBidValue: state.setAuctionBidValue,
      setAuctionBidError: state.setAuctionBidError,
      setAuctionAnswerError: state.setAuctionAnswerError,
      setAuctionAnswerStatus: state.setAuctionAnswerStatus
    });

  return {
    onResetResponder,
    onSubmitAnswer,
    onSelectCatRecipient,
    onSelectCatStake,
    onSubmitCatAnswer,
    onSubmitAuctionBid,
    onPassAuctionTurn,
    onSubmitAuctionAnswer
  };
}
