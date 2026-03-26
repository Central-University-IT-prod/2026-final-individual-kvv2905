import type { FormEvent } from "react";
import { createAuctionBiddingHandlers } from "./auction-question-bidding";
import type { AuctionQuestionHandlers, AuctionQuestionHandlersParams } from "../core";

export function createAuctionQuestionHandlers({
  tr,
  players,
  selectedQuestion,
  auctionStage,
  auctionTurnPlayer,
  auctionTurnIndex,
  auctionHighestBid,
  auctionPassedPlayerIds,
  auctionBidValue,
  auctionAnswerValue,
  auctionResponder,
  applyScoreDelta,
  isAnswerCorrect,
  emitSound,
  onFinishQuestion,
  setAuctionStage,
  setAuctionTurnIndex,
  setAuctionHighestBid,
  setAuctionPassedPlayerIds,
  setAuctionBidValue,
  setAuctionBidError,
  setAuctionAnswerError,
  setAuctionAnswerStatus
}: AuctionQuestionHandlersParams): AuctionQuestionHandlers {
  const { onSubmitAuctionBid, onPassAuctionTurn } = createAuctionBiddingHandlers({
    tr,
    players,
    selectedQuestion,
    auctionStage,
    auctionTurnPlayer,
    auctionTurnIndex,
    auctionHighestBid,
    auctionPassedPlayerIds,
    auctionBidValue,
    emitSound,
    setAuctionStage,
    setAuctionTurnIndex,
    setAuctionHighestBid,
    setAuctionPassedPlayerIds,
    setAuctionBidValue,
    setAuctionBidError
  });

  function onSubmitAuctionAnswer(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!selectedQuestion || auctionStage !== "answer" || !auctionHighestBid || !auctionResponder) {
      return;
    }

    if (auctionAnswerValue.trim().length === 0) {
      setAuctionAnswerError(
        tr("Введите ответ перед отправкой.", "Enter an answer before submitting.")
      );
      return;
    }

    const isCorrect = isAnswerCorrect(auctionAnswerValue, selectedQuestion.question.answer);
    const scoreDelta = isCorrect ? auctionHighestBid.bid : -auctionHighestBid.bid;

    applyScoreDelta(auctionResponder.id, scoreDelta);
    emitSound(isCorrect ? "correct" : "incorrect");
    setAuctionAnswerError(null);
    setAuctionAnswerStatus(isCorrect ? "correct" : "incorrect");
    setAuctionStage("resolved");

    if (isCorrect) {
      onFinishQuestion();
    }
  }

  return {
    onSubmitAuctionBid,
    onPassAuctionTurn,
    onSubmitAuctionAnswer
  };
}
