import type { AppLanguage } from "../../../store/preferences-store";
import { canUseSpeechApi, resetSpeechQueue, speakTextWithFallbacks } from "./speech-synthesis";
import { resolvePreferredVoice, waitForVoices } from "./speech-voices";

export type { SpeechVoiceOption } from "./speech.types";
export { getSpeechVoiceOptions } from "./speech-voices";

export function primeSpeechSynthesis(): void {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return;
  }

  const synthesis = window.speechSynthesis;
  synthesis.resume();
  void waitForVoices();
}

export async function speakText(
  text: string,
  enabled: boolean,
  language: AppLanguage,
  preferredVoiceURI?: string,
  rate = 1
): Promise<void> {
  if (!canUseSpeechApi(enabled, text)) {
    return Promise.resolve();
  }

  const synthesis = window.speechSynthesis;
  await resetSpeechQueue(synthesis);
  const preferredVoice = resolvePreferredVoice(language, preferredVoiceURI);
  await speakTextWithFallbacks(text, language, rate, preferredVoice);
}
