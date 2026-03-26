import { useState } from "react";
import type { FormEvent } from "react";
import type { Player } from "../../../../entities/player/model";
import { speakText } from "../../../../features/media/lib/speech";
import type { SoundEvent } from "../../../../features/media/lib/game-sounds";
import type { AppLanguage } from "../../../../store/preferences-store";

interface UseFinalRoundFormHandlersParams {
  tr: (ru: string, en: string) => string;
  currentBetPlayer: Player | null;
  currentAnswerPlayer: Player | null;
  isAnswerRunning: boolean;
  questionText: string;
  ttsEnabled: boolean;
  language: AppLanguage;
  ttsVoiceURI: string;
  ttsRate: number;
  isAnswerCorrect: (answer: string) => boolean;
  submitBetForCurrentPlayer: (amount: number) => void;
  startAnswerForCurrentPlayer: () => void;
  stopAnswerTimer: () => void;
  submitAnswerForCurrentPlayer: (answer: string) => void;
  emitSound: (event: SoundEvent) => void;
}

export function useFinalRoundFormHandlers({
  tr,
  currentBetPlayer,
  currentAnswerPlayer,
  isAnswerRunning,
  questionText,
  ttsEnabled,
  language,
  ttsVoiceURI,
  ttsRate,
  isAnswerCorrect,
  submitBetForCurrentPlayer,
  startAnswerForCurrentPlayer,
  stopAnswerTimer,
  submitAnswerForCurrentPlayer,
  emitSound
}: UseFinalRoundFormHandlersParams) {
  const [betInput, setBetInput] = useState("");
  const [betError, setBetError] = useState<string | null>(null);
  const [answerInput, setAnswerInput] = useState("");
  const [answerError, setAnswerError] = useState<string | null>(null);

  function onSubmitBet(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!currentBetPlayer) {
      return;
    }

    const parsedAmount = Number(betInput);

    if (!Number.isInteger(parsedAmount)) {
      setBetError(tr("Ставка должна быть целым числом.", "Bet must be an integer."));
      return;
    }

    if (parsedAmount < 1 || parsedAmount > currentBetPlayer.score) {
      setBetError(
        tr(
          `Ставка должна быть в диапазоне от 1 до ${currentBetPlayer.score}.`,
          `Bet must be in the range from 1 to ${currentBetPlayer.score}.`
        )
      );
      return;
    }

    setBetError(null);
    submitBetForCurrentPlayer(parsedAmount);
    emitSound("bid");
    setBetInput("");
  }

  function onSubmitAnswer(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (!currentAnswerPlayer || !isAnswerRunning) {
      return;
    }

    if (answerInput.trim().length === 0) {
      setAnswerError(
        tr(
          "Введите ответ или дождитесь завершения таймера.",
          "Enter an answer or wait for the timer to end."
        )
      );
      return;
    }

    const isCorrect = isAnswerCorrect(answerInput);
    setAnswerError(null);
    emitSound(isCorrect ? "correct" : "incorrect");
    stopAnswerTimer();
    submitAnswerForCurrentPlayer(answerInput);
    setAnswerInput("");
  }

  function onStartAnswer(): void {
    setAnswerError(null);
    setAnswerInput("");
    emitSound("question-open");
    startAnswerForCurrentPlayer();
    void speakText(questionText, ttsEnabled, language, ttsVoiceURI, ttsRate);
  }

  return {
    betInput,
    betError,
    answerInput,
    answerError,
    setBetInput,
    setAnswerInput,
    onSubmitBet,
    onSubmitAnswer,
    onStartAnswer
  };
}
