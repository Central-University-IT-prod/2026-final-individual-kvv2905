import type { NormalQuestionHandlersParams } from "../core";

export function getResponderRequiredError(
  activeResponder: NormalQuestionHandlersParams["activeResponder"],
  tr: NormalQuestionHandlersParams["tr"]
): string | null {
  if (activeResponder) {
    return null;
  }

  return tr("Сначала игрок должен захватить право ответа.", "A player must buzz in first.");
}

export function getEmptyAnswerError(
  answerValue: string,
  tr: NormalQuestionHandlersParams["tr"]
): string | null {
  if (answerValue.trim().length > 0) {
    return null;
  }

  return tr("Введите ответ перед отправкой.", "Enter an answer before submitting.");
}

export function handleIncorrectAnswer(params: {
  activeResponderId: string;
  failedResponderIds: string[];
  playersCount: number;
  timerSeconds: number;
  setFailedResponderIds: NormalQuestionHandlersParams["setFailedResponderIds"];
  setAnswerValue: NormalQuestionHandlersParams["setAnswerValue"];
  setActiveResponderId: NormalQuestionHandlersParams["setActiveResponderId"];
  setRemainingSeconds: NormalQuestionHandlersParams["setRemainingSeconds"];
  setIsTimerRunning: NormalQuestionHandlersParams["setIsTimerRunning"];
  setIsQuestionResolved: NormalQuestionHandlersParams["setIsQuestionResolved"];
}): void {
  const {
    activeResponderId,
    failedResponderIds,
    playersCount,
    timerSeconds,
    setFailedResponderIds,
    setAnswerValue,
    setActiveResponderId,
    setRemainingSeconds,
    setIsTimerRunning,
    setIsQuestionResolved
  } = params;
  const nextFailedResponderIds = failedResponderIds.includes(activeResponderId)
    ? failedResponderIds
    : [...failedResponderIds, activeResponderId];
  const allPlayersFailed = nextFailedResponderIds.length >= playersCount;

  setFailedResponderIds(nextFailedResponderIds);
  setAnswerValue("");
  setActiveResponderId(null);
  setRemainingSeconds(allPlayersFailed ? 0 : timerSeconds);
  setIsTimerRunning(!allPlayersFailed);
  setIsQuestionResolved(allPlayersFailed);
}

export function resolveScoreDelta(cost: number, isCorrect: boolean): number {
  return isCorrect ? cost : -cost;
}

export function resolveAnswerStatus(isCorrect: boolean): "correct" | "incorrect" {
  return isCorrect ? "correct" : "incorrect";
}
