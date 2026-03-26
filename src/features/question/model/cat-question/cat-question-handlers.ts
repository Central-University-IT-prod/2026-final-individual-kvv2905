import type { FormEvent } from "react";
import type { CatQuestionHandlers, CatQuestionHandlersParams } from "../core";

export function createCatQuestionHandlers({
  tr,
  catQuestion,
  catStage,
  catRecipient,
  catRecipientId,
  catStake,
  catAnswerValue,
  applyScoreDelta,
  isAnswerCorrect,
  emitSound,
  onFinishQuestion,
  setCatRecipientId,
  setCatStake,
  setCatStage,
  setCatAnswerError,
  setCatAnswerStatus
}: CatQuestionHandlersParams): CatQuestionHandlers {
  function onSelectCatRecipient(playerId: string): void {
    if (catStage !== "transfer") {
      return;
    }

    setCatRecipientId(playerId);
    setCatStake(null);
    setCatStage("stake");
    setCatAnswerError(null);
  }

  function onSelectCatStake(stake: number): void {
    if (catStage !== "stake" || !catRecipientId) {
      return;
    }

    setCatStake(stake);
    setCatStage("answer");
    setCatAnswerError(null);
  }

  function onSubmitCatAnswer(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!catQuestion || !catRecipient || !catStake || catStage !== "answer") {
      return;
    }

    if (catAnswerValue.trim().length === 0) {
      setCatAnswerError(tr("Введите ответ перед отправкой.", "Enter an answer before submitting."));
      return;
    }

    const isCorrect = isAnswerCorrect(catAnswerValue, catQuestion.answer);
    const scoreDelta = isCorrect ? catStake : -catStake;

    applyScoreDelta(catRecipient.id, scoreDelta);
    emitSound(isCorrect ? "correct" : "incorrect");
    setCatAnswerError(null);
    setCatAnswerStatus(isCorrect ? "correct" : "incorrect");
    setCatStage("resolved");

    if (isCorrect) {
      onFinishQuestion();
    }
  }

  return {
    onSelectCatRecipient,
    onSelectCatStake,
    onSubmitCatAnswer
  };
}
