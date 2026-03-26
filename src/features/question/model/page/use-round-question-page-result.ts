import type { Player } from "../../../../entities/player/model";
import type { RoundQuestionPageComputedData } from "./use-round-question-page-computed";
import type { RoundQuestionPageHandlers } from "./use-round-question-page-handlers";
import type { RoundQuestionState } from "../state";

type TranslateFn = (ru: string, en: string) => string;

interface CreateRoundQuestionPageResultParams {
  tr: TranslateFn;
  players: Player[];
  isDevEnabled: boolean;
  computed: RoundQuestionPageComputedData;
  state: RoundQuestionState;
  handlers: RoundQuestionPageHandlers;
  onFinishQuestion: (nextChooserPlayerId?: string) => void;
  onCancelQuestion: () => void;
}

export function createRoundQuestionPageResult({
  tr,
  players,
  isDevEnabled,
  computed,
  state,
  handlers,
  onFinishQuestion,
  onCancelQuestion
}: CreateRoundQuestionPageResultParams) {
  return {
    tr,
    players,
    isDevEnabled,
    selectedQuestion: computed.selectedQuestion,
    chooserPlayer: computed.chooserPlayer,
    catQuestion: computed.catQuestion,
    activeResponder: computed.activeResponder,
    catRecipient: computed.catRecipient,
    auctionTurnPlayer: computed.auctionTurnPlayer,
    auctionResponder: computed.auctionResponder,
    availableCatRecipients: computed.availableCatRecipients,
    canCloseQuestion: computed.canCloseQuestion,
    isCatQuestion: computed.isCatQuestion,
    isAuctionQuestion: computed.isAuctionQuestion,
    isNormalQuestion: computed.isNormalQuestion,
    timerSeconds: state.timerSeconds,
    remainingSeconds: state.remainingSeconds,
    activeResponderId: state.activeResponderId,
    failedResponderIds: state.failedResponderIds,
    answerValue: state.answerValue,
    answerError: state.answerError,
    lastAnswerStatus: state.lastAnswerStatus,
    isQuestionResolved: state.isQuestionResolved,
    shouldRevealCorrectAnswer: computed.shouldRevealCorrectAnswer,
    catStage: state.catStage,
    catStake: state.catStake,
    catAnswerValue: state.catAnswerValue,
    catAnswerError: state.catAnswerError,
    catAnswerStatus: state.catAnswerStatus,
    shouldRevealCatCorrectAnswer: computed.shouldRevealCatCorrectAnswer,
    auctionStage: state.auctionStage,
    auctionHighestBid: state.auctionHighestBid,
    auctionMinBidForTurn: computed.auctionMinBidForTurn,
    auctionBidValue: state.auctionBidValue,
    auctionBidError: state.auctionBidError,
    auctionAnswerValue: state.auctionAnswerValue,
    auctionAnswerError: state.auctionAnswerError,
    auctionAnswerStatus: state.auctionAnswerStatus,
    shouldRevealAuctionCorrectAnswer: computed.shouldRevealAuctionCorrectAnswer,
    onAnswerValueChange: state.setAnswerValue,
    onSubmitAnswer: handlers.onSubmitAnswer,
    onSelectCatRecipient: handlers.onSelectCatRecipient,
    onSelectCatStake: handlers.onSelectCatStake,
    onCatAnswerValueChange: state.setCatAnswerValue,
    onSubmitCatAnswer: handlers.onSubmitCatAnswer,
    onAuctionBidValueChange: state.setAuctionBidValue,
    onSubmitAuctionBid: handlers.onSubmitAuctionBid,
    onPassAuctionTurn: handlers.onPassAuctionTurn,
    onAuctionAnswerValueChange: state.setAuctionAnswerValue,
    onSubmitAuctionAnswer: handlers.onSubmitAuctionAnswer,
    onFinishQuestion: () => onFinishQuestion(),
    onResetResponder: handlers.onResetResponder,
    onCancelQuestion
  };
}
