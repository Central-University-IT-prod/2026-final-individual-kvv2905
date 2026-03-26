import { useEffect } from "react";
import type { UseRoundQuestionEffectsParams } from "./round-question-effects.types";

type UseRoundQuestionRuntimeEffectsParams = Pick<
  UseRoundQuestionEffectsParams,
  | "isProgressHydrated"
  | "isNormalQuestion"
  | "selectedQuestion"
  | "remainingSeconds"
  | "activeResponderId"
  | "isQuestionResolved"
  | "isTimerRunning"
  | "setRemainingSeconds"
  | "isTimeoutSoundPlayed"
  | "setIsTimeoutSoundPlayed"
  | "emitSound"
  | "players"
  | "failedResponderIds"
  | "setAnswerError"
  | "setActiveResponderId"
>;

export function useRoundQuestionRuntimeEffects({
  isProgressHydrated,
  isNormalQuestion,
  selectedQuestion,
  remainingSeconds,
  activeResponderId,
  isQuestionResolved,
  isTimerRunning,
  setRemainingSeconds,
  isTimeoutSoundPlayed,
  setIsTimeoutSoundPlayed,
  emitSound,
  players,
  failedResponderIds,
  setAnswerError,
  setActiveResponderId
}: UseRoundQuestionRuntimeEffectsParams): void {
  useEffect(() => {
    if (
      !isProgressHydrated ||
      !isNormalQuestion ||
      !selectedQuestion ||
      remainingSeconds <= 0 ||
      activeResponderId ||
      isQuestionResolved ||
      !isTimerRunning
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((currentValue) => Math.max(currentValue - 1, 0));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [
    activeResponderId,
    isNormalQuestion,
    isProgressHydrated,
    isQuestionResolved,
    isTimerRunning,
    remainingSeconds,
    selectedQuestion,
    setRemainingSeconds
  ]);

  useEffect(() => {
    if (
      isTimeoutSoundPlayed ||
      !isNormalQuestion ||
      isQuestionResolved ||
      activeResponderId !== null ||
      remainingSeconds !== 0
    ) {
      return;
    }

    emitSound("timeout");
    setIsTimeoutSoundPlayed(true);
  }, [
    activeResponderId,
    emitSound,
    isNormalQuestion,
    isQuestionResolved,
    isTimeoutSoundPlayed,
    remainingSeconds,
    setIsTimeoutSoundPlayed
  ]);

  useEffect(() => {
    if (
      !isProgressHydrated ||
      !isNormalQuestion ||
      !selectedQuestion ||
      remainingSeconds <= 0 ||
      activeResponderId ||
      isQuestionResolved ||
      !isTimerRunning
    ) {
      return undefined;
    }

    function onKeyDown(event: KeyboardEvent): void {
      const player = players.find(
        (currentPlayer) =>
          currentPlayer.buzzKey === event.code && !failedResponderIds.includes(currentPlayer.id)
      );

      if (!player) {
        return;
      }

      event.preventDefault();
      emitSound("buzz");
      setAnswerError(null);
      setActiveResponderId(player.id);
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    activeResponderId,
    emitSound,
    failedResponderIds,
    isNormalQuestion,
    isProgressHydrated,
    isQuestionResolved,
    isTimerRunning,
    players,
    remainingSeconds,
    selectedQuestion,
    setActiveResponderId,
    setAnswerError
  ]);
}
