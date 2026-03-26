import type { CSSProperties } from "react";
import type { FormEvent } from "react";
import { formatTime } from "../../../features/question/lib/format-time";
import { FINAL_ANSWER_SECONDS } from "../../../store/final-store";

interface FinalAnswersSectionProps {
  tr: (ru: string, en: string) => string;
  currentAnswerPlayer: {
    name: string;
  };
  isAnswerRunning: boolean;
  answerRemainingSeconds: number;
  questionText: string;
  answerInput: string;
  answerError: string | null;
  currentAnswerIndex: number;
  participantsCount: number;
  onStartAnswer: () => void;
  onAnswerInputChange: (value: string) => void;
  onSubmitAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export function FinalAnswersSection({
  tr,
  currentAnswerPlayer,
  isAnswerRunning,
  answerRemainingSeconds,
  questionText,
  answerInput,
  answerError,
  currentAnswerIndex,
  participantsCount,
  onStartAnswer,
  onAnswerInputChange,
  onSubmitAnswer
}: FinalAnswersSectionProps) {
  const timerProgress =
    FINAL_ANSWER_SECONDS > 0
      ? Math.max(0, Math.min(answerRemainingSeconds / FINAL_ANSWER_SECONDS, 1))
      : 0;
  const timerStyle = { "--timer-progress": timerProgress } as CSSProperties;

  return (
    <section className="final-round__card">
      <h2>{tr("Ответы игроков по очереди", "Sequential answers")}</h2>
      <p className="final-round__hint">
        {tr("Сейчас играет", "Current player")}: <strong>{currentAnswerPlayer.name}</strong>.{" "}
        {tr("Остальные должны отойти от экрана.", "Others should step away from the screen.")}
      </p>

      {!isAnswerRunning && (
        <button
          className="final-round__button final-round__button--primary"
          type="button"
          onClick={onStartAnswer}
        >
          {tr("Игрок готов, показать вопрос", "Player is ready, show question")}
        </button>
      )}

      {isAnswerRunning && (
        <div className="final-round__question-block">
          <div
            className={`final-round__timer ${answerRemainingSeconds === 0 ? "final-round__timer--expired" : ""}`}
            style={timerStyle}
          >
            {formatTime(answerRemainingSeconds)}
          </div>
          <p className="final-round__question">{questionText}</p>
          <form className="final-round__form" onSubmit={onSubmitAnswer}>
            <label htmlFor="final-answer-input">{tr("Ответ игрока", "Player answer")}</label>
            <input
              id="final-answer-input"
              className="final-round__input"
              type="text"
              value={answerInput}
              onChange={(event) => onAnswerInputChange(event.target.value)}
              autoComplete="off"
            />
            <button className="final-round__button final-round__button--primary" type="submit">
              {tr("Подтвердить ответ", "Confirm answer")}
            </button>
          </form>
          {answerError && <p className="final-round__error">{answerError}</p>}
        </div>
      )}

      <p className="final-round__progress">
        {tr("Ответило игроков", "Players answered")}: {currentAnswerIndex} {tr("из", "of")}{" "}
        {participantsCount}
      </p>
    </section>
  );
}
