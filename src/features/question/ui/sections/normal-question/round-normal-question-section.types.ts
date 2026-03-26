import type { FormEvent } from "react";
import type { Player } from "../../../../../entities/player/model";
import type { TranslateFn } from "../../../model/core";
import type { AnswerStatus, RoundQuestionLookup } from "../../../model/core";

export interface RoundNormalQuestionSectionProps {
  tr: TranslateFn;
  players: Player[];
  selectedQuestion: RoundQuestionLookup;
  timerSeconds: number;
  remainingSeconds: number;
  activeResponderId: string | null;
  failedResponderIds: string[];
  activeResponder: Player | null;
  isQuestionResolved: boolean;
  isDevEnabled: boolean;
  answerValue: string;
  answerError: string | null;
  lastAnswerStatus: AnswerStatus;
  shouldRevealCorrectAnswer: boolean;
  onAnswerValueChange: (value: string) => void;
  onSubmitAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export interface NormalBuzzSectionProps {
  tr: TranslateFn;
  players: Player[];
  activeResponderId: string | null;
  failedResponderIds: string[];
  activeResponder: Player | null;
  isQuestionResolved: boolean;
  lastAnswerStatus: AnswerStatus;
  remainingSeconds: number;
}

export interface NormalAnswerSectionProps {
  tr: TranslateFn;
  selectedQuestion: RoundQuestionLookup;
  activeResponder: Player | null;
  isQuestionResolved: boolean;
  isDevEnabled: boolean;
  answerValue: string;
  answerError: string | null;
  lastAnswerStatus: AnswerStatus;
  shouldRevealCorrectAnswer: boolean;
  onAnswerValueChange: (value: string) => void;
  onSubmitAnswer: (event: FormEvent<HTMLFormElement>) => void;
}
