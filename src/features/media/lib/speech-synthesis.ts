import type { AppLanguage } from "../../../store/preferences-store";
import { waitForVoices } from "./speech-voices";

interface SpeakOptions {
  text: string;
  language: AppLanguage;
  rate: number;
  voice: SpeechSynthesisVoice | null;
  applyLanguageTag: boolean;
}

function clampSpeechRate(rate: number): number {
  return Math.min(Math.max(rate, 0.7), 1.3);
}

function speakWithVoice({
  text,
  language,
  rate,
  voice,
  applyLanguageTag
}: SpeakOptions): Promise<boolean> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return Promise.resolve(false);
  }

  const synthesis = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  let hasStarted = false;

  if (applyLanguageTag) {
    utterance.lang = voice?.lang ?? (language === "en" ? "en-US" : "ru-RU");
  }

  utterance.rate = clampSpeechRate(rate);
  utterance.volume = 1;
  utterance.pitch = 1;

  if (voice) {
    utterance.voice = voice;
  }

  return new Promise((resolve) => {
    let isDone = false;
    const safetyTimeout = window.setTimeout(
      () => {
        if (isDone) {
          return;
        }

        isDone = true;
        resolve(false);
      },
      Math.max(3500, Math.min(text.length * 120, 14000))
    );

    function finish(success: boolean): void {
      if (isDone) {
        return;
      }

      isDone = true;
      window.clearTimeout(safetyTimeout);
      resolve(success);
    }

    utterance.onstart = () => {
      hasStarted = true;
    };
    utterance.onerror = () => finish(false);
    utterance.onend = () => finish(hasStarted);
    synthesis.resume();
    window.setTimeout(() => {
      synthesis.speak(utterance);
    }, 30);
  });
}

export function canUseSpeechApi(enabled: boolean, text: string): boolean {
  return Boolean(
    enabled && typeof window !== "undefined" && window.speechSynthesis && text.trim().length > 0
  );
}

export async function resetSpeechQueue(synthesis: SpeechSynthesis): Promise<void> {
  await waitForVoices();
  synthesis.cancel();
  await new Promise((resolve) => window.setTimeout(resolve, 20));
}

export async function speakTextWithFallbacks(
  text: string,
  language: AppLanguage,
  rate: number,
  preferredVoice: SpeechSynthesisVoice | null
): Promise<void> {
  const isPrimarySpeakSuccessful = await speakWithVoice({
    text,
    language,
    rate,
    voice: preferredVoice,
    applyLanguageTag: true
  });

  if (isPrimarySpeakSuccessful) {
    return;
  }

  const isDefaultVoiceSuccessful = await speakWithVoice({
    text,
    language,
    rate,
    voice: null,
    applyLanguageTag: true
  });

  if (!isDefaultVoiceSuccessful) {
    await speakWithVoice({
      text,
      language,
      rate,
      voice: null,
      applyLanguageTag: false
    });
  }
}
