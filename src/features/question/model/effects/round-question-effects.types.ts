import type { Player } from "../../../../entities/player/model";
import type { AppLanguage } from "../../../../store/preferences-store";
import type { SoundEvent } from "../../../media/lib/game-sounds";
import type { AuctionBid } from "../auction-question";
import type { AnswerStatus, AuctionStage, CatStage, RoundQuestionLookup } from "../core";
import type { RoundQuestionStateControls, RoundQuestionStateSetters } from "../state";

export interface UseRoundQuestionEffectsParams
  extends
    Pick<
      RoundQuestionStateSetters,
      | "setActiveResponderId"
      | "setAnswerError"
      | "setIsProgressHydrated"
      | "setIsTimeoutSoundPlayed"
      | "setIsTimerRunning"
      | "setRemainingSeconds"
    >,
    Pick<RoundQuestionStateControls, "applyPersistedProgress" | "resetQuestionProgressState"> {
  persistKey: string;
  selectedQuestionId: string | null;
  selectedQuestion: RoundQuestionLookup | null;
  players: Player[];
  language: AppLanguage;
  ttsEnabled: boolean;
  ttsRate: number;
  ttsVoiceURI: string;
  isProgressHydrated: boolean;
  isNormalQuestion: boolean;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  isTimerRunning: boolean;
  isQuestionResolved: boolean;
  isTimeoutSoundPlayed: boolean;
  activeResponderId: string | null;
  failedResponderIds: string[];
  remainingSeconds: number;
  answerValue: string;
  lastAnswerStatus: AnswerStatus;
  catStage: CatStage;
  catQuestion: {
    text: string;
  } | null;
  catRecipientId: string | null;
  catStake: number | null;
  catAnswerValue: string;
  catAnswerStatus: AnswerStatus;
  auctionStage: AuctionStage;
  auctionTurnIndex: number;
  auctionHighestBid: AuctionBid | null;
  auctionPassedPlayerIds: string[];
  auctionBidValue: string;
  auctionAnswerValue: string;
  auctionAnswerStatus: AnswerStatus;
  emitSound: (event: SoundEvent) => void;
}
