import type { FormEvent } from "react";
import type { Player } from "../../../../../entities/player/model";
import type { TranslateFn } from "../../../model/core";
import type { AuctionBid } from "../../../model/auction-question";
import type { AnswerStatus, AuctionStage, RoundQuestionLookup } from "../../../model/core";

interface AuctionAnswerSectionProps {
  tr: TranslateFn;
  selectedQuestion: RoundQuestionLookup;
  auctionStage: AuctionStage;
  auctionHighestBid: AuctionBid;
  auctionResponder: Player | null;
  auctionAnswerValue: string;
  auctionAnswerError: string | null;
  auctionAnswerStatus: AnswerStatus;
  isDevEnabled: boolean;
  shouldRevealAuctionCorrectAnswer: boolean;
  onAuctionAnswerValueChange: (value: string) => void;
  onSubmitAuctionAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export function AuctionAnswerSection({
  tr,
  selectedQuestion,
  auctionStage,
  auctionHighestBid,
  auctionResponder,
  auctionAnswerValue,
  auctionAnswerError,
  auctionAnswerStatus,
  isDevEnabled,
  shouldRevealAuctionCorrectAnswer,
  onAuctionAnswerValueChange,
  onSubmitAuctionAnswer
}: AuctionAnswerSectionProps) {
  const isResolved = auctionStage === "resolved";

  return (
    <>
      <section className="round-question__card">
        <h2>{tr("Вопрос аукциона", "Auction question")}</h2>
        <p>{selectedQuestion.question.text}</p>
        <p className="round-question__special-hint">
          {tr("Отвечает", "Answering")}:{" "}
          <strong>{auctionResponder?.name ?? tr("Игрок", "Player")}</strong>.{" "}
          {tr("Ставка", "Stake")}: {auctionHighestBid.bid}
        </p>
      </section>

      <section className="round-question__answer">
        <h2>{tr("Ответ игрока", "Player answer")}</h2>
        <form className="round-question__answer-form" onSubmit={onSubmitAuctionAnswer}>
          <input
            className="round-question__answer-input"
            type="text"
            value={auctionAnswerValue}
            onChange={(event) => onAuctionAnswerValueChange(event.target.value)}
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
            <strong>{selectedQuestion.question.answer}</strong>
          </p>
        )}
        {shouldRevealAuctionCorrectAnswer && (
          <p className="round-question__answer-result round-question__answer-result--correct">
            {tr("Правильный ответ", "Correct answer")}:{" "}
            <strong>{selectedQuestion.question.answer}</strong>.{" "}
            {tr("Закрытие автоматически...", "Closing automatically...")}
          </p>
        )}
        {auctionAnswerError && (
          <p className="round-question__answer-error" role="alert">
            {auctionAnswerError}
          </p>
        )}
        {auctionAnswerStatus === "correct" && (
          <p className="round-question__answer-result round-question__answer-result--correct">
            {tr("Верно: +", "Correct: +")}
            {auctionHighestBid.bid}
            {tr(" очков.", " points.")}
          </p>
        )}
        {auctionAnswerStatus === "incorrect" && (
          <p className="round-question__answer-result round-question__answer-result--incorrect">
            {tr("Неверно: -", "Incorrect: -")}
            {auctionHighestBid.bid}
            {tr(" очков.", " points.")}
          </p>
        )}
      </section>
    </>
  );
}
