import { useEffect, useRef } from "react";
import { speakText } from "../../../media/lib/speech";
import type { UseRoundQuestionEffectsParams } from "./round-question-effects.types";
import { resolveSpecialQuestionText } from "./use-round-question-speech.utils";

type UseRoundQuestionSpeechEffectsParams = Pick<
  UseRoundQuestionEffectsParams,
  | "selectedQuestionId"
  | "selectedQuestion"
  | "isProgressHydrated"
  | "isCatQuestion"
  | "isAuctionQuestion"
  | "isNormalQuestion"
  | "language"
  | "ttsEnabled"
  | "ttsRate"
  | "ttsVoiceURI"
  | "catQuestion"
  | "catStage"
  | "auctionHighestBid"
  | "auctionStage"
  | "setIsTimerRunning"
>;

export function useRoundQuestionSpeechEffects({
  selectedQuestionId,
  selectedQuestion,
  isProgressHydrated,
  isCatQuestion,
  isAuctionQuestion,
  isNormalQuestion,
  language,
  ttsEnabled,
  ttsRate,
  ttsVoiceURI,
  catQuestion,
  catStage,
  auctionHighestBid,
  auctionStage,
  setIsTimerRunning
}: UseRoundQuestionSpeechEffectsParams): void {
  const spokenSpecialQuestionIdRef = useRef<string | null>(null);

  useEffect(() => {
    spokenSpecialQuestionIdRef.current = null;
  }, [selectedQuestionId]);

  useEffect(() => {
    if (!selectedQuestionId || !isProgressHydrated || !selectedQuestion) {
      return undefined;
    }

    let isCancelled = false;

    if (isCatQuestion || isAuctionQuestion || !isNormalQuestion) {
      setIsTimerRunning(false);
      return undefined;
    }

    if (!ttsEnabled) {
      setIsTimerRunning(true);
      return undefined;
    }

    setIsTimerRunning(false);
    void speakText(selectedQuestion.question.text, ttsEnabled, language, ttsVoiceURI, ttsRate).then(
      () => {
        if (isCancelled) {
          return;
        }

        setIsTimerRunning(true);
      }
    );

    return () => {
      isCancelled = true;
    };
  }, [
    isAuctionQuestion,
    isCatQuestion,
    isNormalQuestion,
    isProgressHydrated,
    language,
    selectedQuestion,
    selectedQuestionId,
    setIsTimerRunning,
    ttsEnabled,
    ttsRate,
    ttsVoiceURI
  ]);

  useEffect(() => {
    if (!selectedQuestionId || !isProgressHydrated || !selectedQuestion || !ttsEnabled) {
      return;
    }

    const textToSpeak = resolveSpecialQuestionText({
      isCatQuestion,
      isAuctionQuestion,
      catQuestionText: catQuestion?.text ?? null,
      catStage,
      auctionStage,
      auctionHighestBid,
      selectedQuestionText: selectedQuestion.question.text
    });

    if (!textToSpeak || spokenSpecialQuestionIdRef.current === selectedQuestionId) {
      return;
    }

    spokenSpecialQuestionIdRef.current = selectedQuestionId;
    void speakText(textToSpeak, ttsEnabled, language, ttsVoiceURI, ttsRate);
  }, [
    auctionHighestBid,
    auctionStage,
    catQuestion,
    catStage,
    isAuctionQuestion,
    isCatQuestion,
    isProgressHydrated,
    language,
    selectedQuestion,
    selectedQuestionId,
    ttsEnabled,
    ttsRate,
    ttsVoiceURI
  ]);
}
