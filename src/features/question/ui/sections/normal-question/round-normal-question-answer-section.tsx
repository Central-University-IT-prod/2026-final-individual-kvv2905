import type { NormalAnswerSectionProps } from "./round-normal-question-section.types";

export function NormalAnswerSection({
  tr,
  selectedQuestion,
  activeResponder,
  isQuestionResolved,
  isDevEnabled,
  answerValue,
  answerError,
  lastAnswerStatus,
  shouldRevealCorrectAnswer,
  onAnswerValueChange,
  onSubmitAnswer
}: NormalAnswerSectionProps) {
  const answerCost = selectedQuestion.question.cost;
  const answerLabel = activeResponder
    ? tr("Сейчас отвечает", "Now answering")
    : tr("Пока никто не захватил право ответа.", "No one has buzzed in yet.");
  const canSubmit = Boolean(activeResponder) && !isQuestionResolved;

  return (
    <section className="round-question__answer">
      <h2>{tr("Ответ игрока", "Player answer")}</h2>
      {activeResponder ? (
        <p className="round-question__answer-player">
          {answerLabel}: <strong>{activeResponder.name}</strong>
        </p>
      ) : (
        <p className="round-question__answer-player">{answerLabel}</p>
      )}

      <form className="round-question__answer-form" onSubmit={onSubmitAnswer}>
        <input
          className="round-question__answer-input"
          type="text"
          value={answerValue}
          onChange={(event) => onAnswerValueChange(event.target.value)}
          placeholder={tr("Введите ответ", "Enter answer")}
          disabled={!canSubmit}
          autoComplete="off"
        />
        <button
          className="round-question__button round-question__button--primary"
          type="submit"
          disabled={!canSubmit}
        >
          {tr("Проверить ответ", "Check answer")}
        </button>
      </form>

      {isDevEnabled && (
        <p className="round-question__dev-answer">
          {tr("Правильный ответ (dev)", "Correct answer (dev)")}:{" "}
          <strong>{selectedQuestion.question.answer}</strong>
        </p>
      )}
      {shouldRevealCorrectAnswer && (
        <p className="round-question__answer-result round-question__answer-result--correct">
          {tr("Правильный ответ", "Correct answer")}:{" "}
          <strong>{selectedQuestion.question.answer}</strong>.{" "}
          {tr("Закрытие автоматически...", "Closing automatically...")}
        </p>
      )}
      {answerError && (
        <p className="round-question__answer-error" role="alert">
          {answerError}
        </p>
      )}
      {lastAnswerStatus === "correct" && (
        <p className="round-question__answer-result round-question__answer-result--correct">
          {tr("Верно: +", "Correct: +")}
          {answerCost}
          {tr(" очков.", " points.")}
        </p>
      )}
      {lastAnswerStatus === "incorrect" && (
        <p className="round-question__answer-result round-question__answer-result--incorrect">
          {tr("Неверно: -", "Incorrect: -")}
          {answerCost}
          {tr(" очков.", " points.")}
        </p>
      )}
    </section>
  );
}
