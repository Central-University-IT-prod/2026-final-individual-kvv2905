import type { FormEvent } from "react";
import type { Player } from "../../../../../entities/player/model";
import type { CatQuestionContent } from "../../../../../entities/round/model";
import type { TranslateFn } from "../../../model/core";
import type { AnswerStatus, CatStage } from "../../../model/core";

interface CatAnswerSectionProps {
  tr: TranslateFn;
  catQuestion: CatQuestionContent;
  catRecipient: Player;
  catStage: CatStage;
  catStake: number | null;
  catAnswerValue: string;
  catAnswerError: string | null;
  catAnswerStatus: AnswerStatus;
  isDevEnabled: boolean;
  shouldRevealCatCorrectAnswer: boolean;
  onCatAnswerValueChange: (value: string) => void;
  onSubmitCatAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export function CatAnswerSection({
  tr,
  catQuestion,
  catRecipient,
  catStage,
  catStake,
  catAnswerValue,
  catAnswerError,
  catAnswerStatus,
  isDevEnabled,
  shouldRevealCatCorrectAnswer,
  onCatAnswerValueChange,
  onSubmitCatAnswer
}: CatAnswerSectionProps) {
  const isResolved = catStage === "resolved";

  return (
    <>
      <section className="round-question__card">
        <h2>{tr("Вопрос кота в мешке", "Cat-in-the-bag question")}</h2>
        <p>{catQuestion.text}</p>
        {catStake !== null && (
          <p className="round-question__special-hint">
            {tr("Ставка", "Stake")}: <strong>{catStake}</strong>
          </p>
        )}
      </section>

      <section className="round-question__answer">
        <h2>{tr("Ответ игрока", "Player answer")}</h2>
        <p className="round-question__answer-player">
          {tr("Отвечает только", "Only this player answers")}: <strong>{catRecipient.name}</strong>
        </p>

        <form className="round-question__answer-form" onSubmit={onSubmitCatAnswer}>
          <input
            className="round-question__answer-input"
            type="text"
            value={catAnswerValue}
            onChange={(event) => onCatAnswerValueChange(event.target.value)}
            placeholder={tr("Введите ответ", "Enter answer")}
            disabled={isResolved}
            autoComplete="off"
          />
          <button
            className="round-question__button round-question__button--primary"
            type="submit"
            disabled={isResolved}
          >
            {tr("Проверить ответ", "Check answer")}
          </button>
        </form>

        {isDevEnabled && (
          <p className="round-question__dev-answer">
            {tr("Правильный ответ (dev)", "Correct answer (dev)")}:{" "}
            <strong>{catQuestion.answer}</strong>
          </p>
        )}
        {shouldRevealCatCorrectAnswer && (
          <p className="round-question__answer-result round-question__answer-result--correct">
            {tr("Правильный ответ", "Correct answer")}: <strong>{catQuestion.answer}</strong>.{" "}
            {tr("Закрытие автоматически...", "Closing automatically...")}
          </p>
        )}
        {catAnswerError && (
          <p className="round-question__answer-error" role="alert">
            {catAnswerError}
          </p>
        )}
        {catAnswerStatus === "correct" && catStake !== null && (
          <p className="round-question__answer-result round-question__answer-result--correct">
            {tr("Верно: +", "Correct: +")}
            {catStake}
            {tr(" очков.", " points.")}
          </p>
        )}
        {catAnswerStatus === "incorrect" && catStake !== null && (
          <p className="round-question__answer-result round-question__answer-result--incorrect">
            {tr("Неверно: -", "Incorrect: -")}
            {catStake}
            {tr(" очков.", " points.")}
          </p>
        )}
      </section>
    </>
  );
}
