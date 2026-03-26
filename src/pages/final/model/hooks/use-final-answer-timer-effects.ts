import { useEffect } from "react";
import type { SoundEvent } from "../../../../features/media/lib/game-sounds";
import type { FinalStage } from "../../../../store/final-store";

interface FinalAnswerTimerEffectsParams {
  stage: FinalStage;
  isAnswerRunning: boolean;
  answerRemainingSeconds: number;
  tickAnswerTimer: () => void;
  stopAnswerTimer: () => void;
  submitAnswerForCurrentPlayer: (answer: string) => void;
  emitSound: (event: SoundEvent) => void;
}

export function useFinalAnswerTimerEffects({
  stage,
  isAnswerRunning,
  answerRemainingSeconds,
  tickAnswerTimer,
  stopAnswerTimer,
  submitAnswerForCurrentPlayer,
  emitSound
}: FinalAnswerTimerEffectsParams): void {
  useEffect(() => {
    if (stage !== "answers" || !isAnswerRunning) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      tickAnswerTimer();
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isAnswerRunning, stage, tickAnswerTimer]);

  useEffect(() => {
    if (stage !== "answers" || !isAnswerRunning || answerRemainingSeconds > 0) {
      return;
    }

    emitSound("timeout");
    stopAnswerTimer();
    submitAnswerForCurrentPlayer("");
  }, [
    answerRemainingSeconds,
    emitSound,
    isAnswerRunning,
    stage,
    stopAnswerTimer,
    submitAnswerForCurrentPlayer
  ]);
}
