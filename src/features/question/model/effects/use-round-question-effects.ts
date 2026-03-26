import type { UseRoundQuestionEffectsParams } from "./round-question-effects.types";
import { useRoundQuestionPersistenceEffects } from "./use-round-question-persistence-effects";
import { useRoundQuestionRuntimeEffects } from "./use-round-question-runtime-effects";
import { useRoundQuestionSpeechEffects } from "./use-round-question-speech-effects";

export function useRoundQuestionEffects(params: UseRoundQuestionEffectsParams): void {
  useRoundQuestionPersistenceEffects(params);
  useRoundQuestionSpeechEffects(params);
  useRoundQuestionRuntimeEffects(params);
}
