import type { Player } from "../../../../entities/player/model";
import type { CatQuestionContent } from "../../../../entities/round/model";
import type { AppLanguage } from "../../../../store/preferences-store";
import type { SoundEvent } from "../../../media/lib/game-sounds";
import { useRoundQuestionEffects } from "../effects";
import type { RoundQuestionLookup } from "../core";
import type { RoundQuestionState } from "../state";

interface UseRoundQuestionPageEffectsParams {
  persistKey: string;
  selectedQuestionId: string | null;
  selectedQuestion: RoundQuestionLookup | null;
  players: Player[];
  language: AppLanguage;
  ttsEnabled: boolean;
  ttsRate: number;
  ttsVoiceURI: string;
  isNormalQuestion: boolean;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  catQuestion: CatQuestionContent | null;
  emitSound: (event: SoundEvent) => void;
  state: RoundQuestionState;
}

export function useRoundQuestionPageEffects({
  persistKey,
  selectedQuestionId,
  selectedQuestion,
  players,
  language,
  ttsEnabled,
  ttsRate,
  ttsVoiceURI,
  isNormalQuestion,
  isCatQuestion,
  isAuctionQuestion,
  catQuestion,
  emitSound,
  state
}: UseRoundQuestionPageEffectsParams): void {
  useRoundQuestionEffects({
    persistKey,
    selectedQuestionId,
    selectedQuestion,
    players,
    language,
    ttsEnabled,
    ttsRate,
    ttsVoiceURI,
    isProgressHydrated: state.isProgressHydrated,
    isNormalQuestion,
    isCatQuestion,
    isAuctionQuestion,
    isTimerRunning: state.isTimerRunning,
    isQuestionResolved: state.isQuestionResolved,
    isTimeoutSoundPlayed: state.isTimeoutSoundPlayed,
    activeResponderId: state.activeResponderId,
    failedResponderIds: state.failedResponderIds,
    remainingSeconds: state.remainingSeconds,
    answerValue: state.answerValue,
    lastAnswerStatus: state.lastAnswerStatus,
    catStage: state.catStage,
    catQuestion,
    catRecipientId: state.catRecipientId,
    catStake: state.catStake,
    catAnswerValue: state.catAnswerValue,
    catAnswerStatus: state.catAnswerStatus,
    auctionStage: state.auctionStage,
    auctionTurnIndex: state.auctionTurnIndex,
    auctionHighestBid: state.auctionHighestBid,
    auctionPassedPlayerIds: state.auctionPassedPlayerIds,
    auctionBidValue: state.auctionBidValue,
    auctionAnswerValue: state.auctionAnswerValue,
    auctionAnswerStatus: state.auctionAnswerStatus,
    setActiveResponderId: state.setActiveResponderId,
    setAnswerError: state.setAnswerError,
    setIsProgressHydrated: state.setIsProgressHydrated,
    setIsTimeoutSoundPlayed: state.setIsTimeoutSoundPlayed,
    setIsTimerRunning: state.setIsTimerRunning,
    setRemainingSeconds: state.setRemainingSeconds,
    applyPersistedProgress: state.applyPersistedProgress,
    resetQuestionProgressState: state.resetQuestionProgressState,
    emitSound
  });
}
