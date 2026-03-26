import type { FormEvent } from "react";
import type { Player } from "../../../../entities/player/model";
import type { CatQuestionContent } from "../../../../entities/round/model";
import type { SoundEvent } from "../../../media/lib/game-sounds";
import type { AuctionBid } from "../auction-question";
import type {
  AnswerStatus,
  AuctionStage,
  CatStage,
  RoundQuestionLookup
} from "./round-question.types";
import type { TranslateFn } from "./question-ui.types";
import type { StateSetter } from "../state";

export interface NormalQuestionHandlersParams {
  tr: TranslateFn;
  timerSeconds: number;
  players: Player[];
  selectedQuestion: RoundQuestionLookup | null;
  isNormalQuestion: boolean;
  isQuestionResolved: boolean;
  activeResponder: Player | null;
  failedResponderIds: string[];
  answerValue: string;
  applyScoreDelta: (playerId: string, scoreDelta: number) => void;
  isAnswerCorrect: (userAnswer: string, expectedAnswer: string) => boolean;
  emitSound: (event: SoundEvent) => void;
  onFinishQuestion: (nextChooserPlayerId?: string) => void;
  setRemainingSeconds: StateSetter<number>;
  setIsTimerRunning: StateSetter<boolean>;
  setActiveResponderId: StateSetter<string | null>;
  setFailedResponderIds: StateSetter<string[]>;
  setAnswerValue: StateSetter<string>;
  setAnswerError: StateSetter<string | null>;
  setLastAnswerStatus: StateSetter<AnswerStatus>;
  setIsQuestionResolved: StateSetter<boolean>;
}

export interface CatQuestionHandlersParams {
  tr: TranslateFn;
  catQuestion: CatQuestionContent | null;
  catStage: CatStage;
  catRecipient: Player | null;
  catRecipientId: string | null;
  catStake: number | null;
  catAnswerValue: string;
  applyScoreDelta: (playerId: string, scoreDelta: number) => void;
  isAnswerCorrect: (userAnswer: string, expectedAnswer: string) => boolean;
  emitSound: (event: SoundEvent) => void;
  onFinishQuestion: () => void;
  setCatRecipientId: StateSetter<string | null>;
  setCatStake: StateSetter<number | null>;
  setCatStage: StateSetter<CatStage>;
  setCatAnswerError: StateSetter<string | null>;
  setCatAnswerStatus: StateSetter<AnswerStatus>;
}

export interface AuctionQuestionHandlersParams {
  tr: TranslateFn;
  players: Player[];
  selectedQuestion: RoundQuestionLookup | null;
  auctionStage: AuctionStage;
  auctionTurnPlayer: Player | null;
  auctionTurnIndex: number;
  auctionHighestBid: AuctionBid | null;
  auctionPassedPlayerIds: string[];
  auctionBidValue: string;
  auctionAnswerValue: string;
  auctionResponder: Player | null;
  applyScoreDelta: (playerId: string, scoreDelta: number) => void;
  isAnswerCorrect: (userAnswer: string, expectedAnswer: string) => boolean;
  emitSound: (event: SoundEvent) => void;
  onFinishQuestion: () => void;
  setAuctionStage: StateSetter<AuctionStage>;
  setAuctionTurnIndex: StateSetter<number>;
  setAuctionHighestBid: StateSetter<AuctionBid | null>;
  setAuctionPassedPlayerIds: StateSetter<string[]>;
  setAuctionBidValue: StateSetter<string>;
  setAuctionBidError: StateSetter<string | null>;
  setAuctionAnswerError: StateSetter<string | null>;
  setAuctionAnswerStatus: StateSetter<AnswerStatus>;
}

export interface NormalQuestionHandlers {
  onResetResponder: () => void;
  onSubmitAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export interface CatQuestionHandlers {
  onSelectCatRecipient: (playerId: string) => void;
  onSelectCatStake: (stake: number) => void;
  onSubmitCatAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export interface AuctionQuestionHandlers {
  onSubmitAuctionBid: (event: FormEvent<HTMLFormElement>) => void;
  onPassAuctionTurn: () => void;
  onSubmitAuctionAnswer: (event: FormEvent<HTMLFormElement>) => void;
}
