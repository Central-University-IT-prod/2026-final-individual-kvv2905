import type { FormEvent } from "react";
import {
  getEmptyAnswerError,
  getResponderRequiredError,
  handleIncorrectAnswer,
  resolveAnswerStatus,
  resolveScoreDelta
} from "./normal-question-handler.helpers";
import type { NormalQuestionHandlers, NormalQuestionHandlersParams } from "../core";

export function createNormalQuestionHandlers({
  tr,
  timerSeconds,
  players,
  selectedQuestion,
  isNormalQuestion,
  isQuestionResolved,
  activeResponder,
  failedResponderIds,
  answerValue,
  applyScoreDelta,
  isAnswerCorrect,
  emitSound,
  onFinishQuestion,
  setRemainingSeconds,
  setIsTimerRunning,
  setActiveResponderId,
  setFailedResponderIds,
  setAnswerValue,
  setAnswerError,
  setLastAnswerStatus,
  setIsQuestionResolved
}: NormalQuestionHandlersParams): NormalQuestionHandlers {
  function onResetResponder(): void {
    setActiveResponderId(null);
    setAnswerValue("");
    setAnswerError(null);
    setLastAnswerStatus("idle");
    setRemainingSeconds(timerSeconds);
    setIsTimerRunning(true);
  }

  function onSubmitAnswer(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!selectedQuestion || !isNormalQuestion || isQuestionResolved) {
      return;
    }

    const responderRequiredError = getResponderRequiredError(activeResponder, tr);

    if (responderRequiredError) {
      setAnswerError(responderRequiredError);
      return;
    }

    if (!activeResponder) {
      return;
    }

    const emptyAnswerError = getEmptyAnswerError(answerValue, tr);

    if (emptyAnswerError) {
      setAnswerError(emptyAnswerError);
      return;
    }

    const isCorrect = isAnswerCorrect(answerValue, selectedQuestion.question.answer);
    const scoreDelta = resolveScoreDelta(selectedQuestion.question.cost, isCorrect);
    const answerStatus = resolveAnswerStatus(isCorrect);
    const responderId = activeResponder.id;

    applyScoreDelta(responderId, scoreDelta);
    emitSound(answerStatus);
    setAnswerError(null);
    setLastAnswerStatus(answerStatus);

    if (isCorrect) {
      setIsQuestionResolved(true);
      onFinishQuestion(responderId);
      return;
    }

    handleIncorrectAnswer({
      activeResponderId: responderId,
      failedResponderIds,
      playersCount: players.length,
      timerSeconds,
      setFailedResponderIds,
      setAnswerValue,
      setActiveResponderId,
      setRemainingSeconds,
      setIsTimerRunning,
      setIsQuestionResolved
    });
  }

  return {
    onResetResponder,
    onSubmitAnswer
  };
}
