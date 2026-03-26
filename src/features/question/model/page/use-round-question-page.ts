import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { playGameSound, type SoundEvent } from "../../../media/lib/game-sounds";
import { useLocaleText } from "../../../i18n/model";
import { useDevStore } from "../../../../store/dev-store";
import { usePreferencesStore } from "../../../../store/preferences-store";
import { useSetupStore } from "../../../../store/setup-store";
import type { RoundQuestionPageTemplateProps } from "../core";
import { useRoundQuestionPageActions } from "./use-round-question-page-actions";
import { useRoundQuestionPageAutoClose } from "./use-round-question-page-auto-close";
import { useRoundQuestionPageComputed } from "./use-round-question-page-computed";
import { useRoundQuestionPageEffects } from "./use-round-question-page-effects";
import { useRoundQuestionPageHandlers } from "./use-round-question-page-handlers";
import { createRoundQuestionPageResult } from "./use-round-question-page-result";
import { useRoundQuestionState } from "../state";

export function useRoundQuestionPage({
  timerSeconds,
  boardPath,
  persistKey,
  findQuestionById,
  isAnswerCorrect,
  localizeCatQuestion,
  selectedQuestionId,
  chooserPlayerId,
  specialQuestionMap,
  catQuestionMap,
  clearSelectedQuestion,
  markSelectedQuestionAsPlayed
}: RoundQuestionPageTemplateProps) {
  const navigate = useNavigate();
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const applyScoreDelta = useSetupStore((state) => state.applyScoreDelta);
  const isDevEnabled = useDevStore((state) => state.isEnabled);
  const language = usePreferencesStore((state) => state.language);
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const soundVolume = usePreferencesStore((state) => state.soundVolume);
  const ttsEnabled = usePreferencesStore((state) => state.ttsEnabled);
  const ttsRate = usePreferencesStore((state) => state.ttsRate);
  const ttsVoiceURI = usePreferencesStore((state) => state.ttsVoiceURI);
  const state = useRoundQuestionState(timerSeconds);

  const computed = useRoundQuestionPageComputed({
    findQuestionById,
    selectedQuestionId,
    specialQuestionMap,
    chooserPlayerId,
    catQuestionMap,
    localizeCatQuestion,
    language,
    players,
    activeResponderId: state.activeResponderId,
    catRecipientId: state.catRecipientId,
    auctionTurnIndex: state.auctionTurnIndex,
    auctionHighestBid: state.auctionHighestBid,
    catStage: state.catStage,
    auctionStage: state.auctionStage,
    isQuestionResolved: state.isQuestionResolved,
    remainingSeconds: state.remainingSeconds,
    lastAnswerStatus: state.lastAnswerStatus,
    failedResponderCount: state.failedResponderIds.length,
    catAnswerStatus: state.catAnswerStatus,
    auctionAnswerStatus: state.auctionAnswerStatus
  });

  const emitSound = useCallback(
    (event: SoundEvent): void => {
      if (!soundEnabled) {
        return;
      }

      playGameSound(event, soundVolume);
    },
    [soundEnabled, soundVolume]
  );
  const { onCancelQuestion, onFinishQuestion } = useRoundQuestionPageActions({
    boardPath,
    persistKey,
    clearSelectedQuestion,
    markSelectedQuestionAsPlayed,
    isCatQuestion: computed.isCatQuestion,
    isAuctionQuestion: computed.isAuctionQuestion,
    catRecipientId: state.catRecipientId,
    auctionHighestBidPlayerId: state.auctionHighestBid?.playerId ?? null,
    lastAnswerStatus: state.lastAnswerStatus,
    activeResponderId: state.activeResponderId,
    emitSound,
    navigate
  });

  useRoundQuestionPageEffects({
    persistKey,
    selectedQuestionId,
    selectedQuestion: computed.selectedQuestion,
    players,
    language,
    ttsEnabled,
    ttsRate,
    ttsVoiceURI,
    isNormalQuestion: computed.isNormalQuestion,
    isCatQuestion: computed.isCatQuestion,
    isAuctionQuestion: computed.isAuctionQuestion,
    catQuestion: computed.catQuestion,
    emitSound,
    state
  });
  useRoundQuestionPageAutoClose({
    isDevEnabled,
    isProgressHydrated: state.isProgressHydrated,
    isNormalQuestion: computed.isNormalQuestion,
    hasSelectedQuestion: Boolean(computed.selectedQuestion),
    shouldRevealCorrectAnswer: computed.shouldRevealCorrectAnswer,
    shouldRevealCatCorrectAnswer: computed.shouldRevealCatCorrectAnswer,
    shouldRevealAuctionCorrectAnswer: computed.shouldRevealAuctionCorrectAnswer,
    onFinishQuestion: () => onFinishQuestion()
  });
  const handlers = useRoundQuestionPageHandlers({
    tr,
    timerSeconds,
    players,
    selectedQuestion: computed.selectedQuestion,
    isNormalQuestion: computed.isNormalQuestion,
    activeResponder: computed.activeResponder,
    catQuestion: computed.catQuestion,
    catRecipient: computed.catRecipient,
    auctionTurnPlayer: computed.auctionTurnPlayer,
    auctionResponder: computed.auctionResponder,
    applyScoreDelta,
    isAnswerCorrect,
    emitSound,
    onFinishQuestion,
    state
  });

  return createRoundQuestionPageResult({
    tr,
    players,
    isDevEnabled,
    computed,
    state,
    handlers,
    onFinishQuestion,
    onCancelQuestion
  });
}
