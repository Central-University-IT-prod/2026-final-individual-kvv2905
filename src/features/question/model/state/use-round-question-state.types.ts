import type { Dispatch, SetStateAction } from "react";
import type { AuctionBid } from "../auction-question";
import type { AnswerStatus, AuctionStage, CatStage, RoundQuestionProgress } from "../core";

export type StateSetter<T> = Dispatch<SetStateAction<T>>;

export interface RoundQuestionStateValues {
  timerSeconds: number;
  remainingSeconds: number;
  activeResponderId: string | null;
  failedResponderIds: string[];
  answerValue: string;
  answerError: string | null;
  lastAnswerStatus: AnswerStatus;
  isQuestionResolved: boolean;
  catStage: CatStage;
  catRecipientId: string | null;
  catStake: number | null;
  catAnswerValue: string;
  catAnswerError: string | null;
  catAnswerStatus: AnswerStatus;
  auctionStage: AuctionStage;
  auctionTurnIndex: number;
  auctionHighestBid: AuctionBid | null;
  auctionPassedPlayerIds: string[];
  auctionBidValue: string;
  auctionBidError: string | null;
  auctionAnswerValue: string;
  auctionAnswerError: string | null;
  auctionAnswerStatus: AnswerStatus;
  isProgressHydrated: boolean;
  isTimeoutSoundPlayed: boolean;
  isTimerRunning: boolean;
}

export interface RoundQuestionStateSetters {
  setRemainingSeconds: StateSetter<number>;
  setActiveResponderId: StateSetter<string | null>;
  setFailedResponderIds: StateSetter<string[]>;
  setAnswerValue: StateSetter<string>;
  setAnswerError: StateSetter<string | null>;
  setLastAnswerStatus: StateSetter<AnswerStatus>;
  setIsQuestionResolved: StateSetter<boolean>;
  setCatStage: StateSetter<CatStage>;
  setCatRecipientId: StateSetter<string | null>;
  setCatStake: StateSetter<number | null>;
  setCatAnswerValue: StateSetter<string>;
  setCatAnswerError: StateSetter<string | null>;
  setCatAnswerStatus: StateSetter<AnswerStatus>;
  setAuctionStage: StateSetter<AuctionStage>;
  setAuctionTurnIndex: StateSetter<number>;
  setAuctionHighestBid: StateSetter<AuctionBid | null>;
  setAuctionPassedPlayerIds: StateSetter<string[]>;
  setAuctionBidValue: StateSetter<string>;
  setAuctionBidError: StateSetter<string | null>;
  setAuctionAnswerValue: StateSetter<string>;
  setAuctionAnswerError: StateSetter<string | null>;
  setAuctionAnswerStatus: StateSetter<AnswerStatus>;
  setIsProgressHydrated: StateSetter<boolean>;
  setIsTimeoutSoundPlayed: StateSetter<boolean>;
  setIsTimerRunning: StateSetter<boolean>;
}

export interface RoundQuestionStateControls {
  resetQuestionProgressState: () => void;
  applyPersistedProgress: (progress: RoundQuestionProgress) => void;
}

export type RoundQuestionState = RoundQuestionStateValues &
  RoundQuestionStateSetters &
  RoundQuestionStateControls;
