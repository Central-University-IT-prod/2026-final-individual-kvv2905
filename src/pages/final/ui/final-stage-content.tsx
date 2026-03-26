import type { FormEvent } from "react";
import type { Player } from "../../../entities/player/model";
import { FinalBetsSection } from "./final-bets-section";
import { FinalAnswersSection } from "./final-answers-section";
import { FinalRevealSection } from "./final-reveal-section";
import type { FinalResult } from "../model";
import type { FinalStage } from "../../../store/final-store";

interface FinalStageContentProps {
  stage: FinalStage;
  tr: (ru: string, en: string) => string;
  currentBetPlayer: Player | null;
  betInput: string;
  betError: string | null;
  currentBetIndex: number;
  participantsCount: number;
  onBetInputChange: (value: string) => void;
  onSubmitBet: (event: FormEvent<HTMLFormElement>) => void;
  currentAnswerPlayer: Player | null;
  isAnswerRunning: boolean;
  answerRemainingSeconds: number;
  questionText: string;
  answerInput: string;
  answerError: string | null;
  currentAnswerIndex: number;
  onStartAnswer: () => void;
  onAnswerInputChange: (value: string) => void;
  onSubmitAnswer: (event: FormEvent<HTMLFormElement>) => void;
  theme: string;
  correctAnswer: string;
  results: FinalResult[];
  onApplyFinalResults: () => void;
}

export function FinalStageContent({
  stage,
  tr,
  currentBetPlayer,
  betInput,
  betError,
  currentBetIndex,
  participantsCount,
  onBetInputChange,
  onSubmitBet,
  currentAnswerPlayer,
  isAnswerRunning,
  answerRemainingSeconds,
  questionText,
  answerInput,
  answerError,
  currentAnswerIndex,
  onStartAnswer,
  onAnswerInputChange,
  onSubmitAnswer,
  theme,
  correctAnswer,
  results,
  onApplyFinalResults
}: FinalStageContentProps) {
  if (stage === "bets" && currentBetPlayer) {
    return (
      <FinalBetsSection
        tr={tr}
        currentBetPlayer={currentBetPlayer}
        betInput={betInput}
        betError={betError}
        currentBetIndex={currentBetIndex}
        participantsCount={participantsCount}
        onBetInputChange={onBetInputChange}
        onSubmitBet={onSubmitBet}
      />
    );
  }

  if (stage === "answers" && currentAnswerPlayer) {
    return (
      <FinalAnswersSection
        tr={tr}
        currentAnswerPlayer={currentAnswerPlayer}
        isAnswerRunning={isAnswerRunning}
        answerRemainingSeconds={answerRemainingSeconds}
        questionText={questionText}
        answerInput={answerInput}
        answerError={answerError}
        currentAnswerIndex={currentAnswerIndex}
        participantsCount={participantsCount}
        onStartAnswer={onStartAnswer}
        onAnswerInputChange={onAnswerInputChange}
        onSubmitAnswer={onSubmitAnswer}
      />
    );
  }

  if (stage === "reveal" || stage === "complete") {
    return (
      <FinalRevealSection
        tr={tr}
        theme={theme}
        correctAnswer={correctAnswer}
        results={results}
        onApplyFinalResults={onApplyFinalResults}
      />
    );
  }

  return null;
}
