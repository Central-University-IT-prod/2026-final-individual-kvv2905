import type {
  CatQuestionAssignmentMap,
  CatQuestionContent,
  SpecialQuestionMap
} from "../../../../entities/round/model";
import type { AppLanguage } from "../../../../store/preferences-store";
import type { AuctionBid } from "../auction-question";

export type AnswerStatus = "idle" | "correct" | "incorrect";

export type CatStage = "transfer" | "stake" | "answer" | "resolved";

export type AuctionStage = "bidding" | "answer" | "resolved";

export interface RoundQuestionProgress {
  remainingSeconds: number;
  activeResponderId: string | null;
  failedResponderIds: string[];
  answerValue: string;
  lastAnswerStatus: AnswerStatus;
  isQuestionResolved: boolean;
  catStage: CatStage;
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
}

export interface RoundQuestionLookup {
  topic: {
    title: string;
  };
  question: {
    cost: number;
    text: string;
    answer: string;
  };
}

export interface LocalizedText {
  ru: string;
  en: string;
}

export interface RoundQuestionPageTemplateProps {
  timerSeconds: number;
  boardPath: string;
  noQuestionMessage: LocalizedText;
  roundStakeHint: LocalizedText;
  persistKey: string;
  stakeOptions: readonly number[];
  findQuestionById: (
    questionId: string | null,
    language: AppLanguage
  ) => RoundQuestionLookup | null;
  isAnswerCorrect: (userAnswer: string, expectedAnswer: string) => boolean;
  localizeCatQuestion: (
    question: CatQuestionContent | null,
    language: AppLanguage
  ) => CatQuestionContent | null;
  selectedQuestionId: string | null;
  chooserPlayerId: string | null;
  specialQuestionMap: SpecialQuestionMap;
  catQuestionMap: CatQuestionAssignmentMap;
  clearSelectedQuestion: () => void;
  markSelectedQuestionAsPlayed: (nextChooserPlayerId?: string) => void;
}
