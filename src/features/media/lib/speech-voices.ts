import type { AppLanguage } from "../../../store/preferences-store";
import type { SpeechVoiceOption } from "./speech.types";

const PREFERRED_ENGLISH_VOICE_TOKENS = [
  "google us english",
  "samantha",
  "aria",
  "allison",
  "zira",
  "david"
];

function getAllVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return [];
  }

  return window.speechSynthesis.getVoices();
}

function getMatchingVoices(language: AppLanguage): SpeechSynthesisVoice[] {
  const voices = getAllVoices();
  const langPrefix = language === "en" ? "en" : "ru";
  return voices.filter((voice) => voice.lang.toLowerCase().startsWith(langPrefix));
}

function getEnglishVoiceRank(voice: SpeechSynthesisVoice): number {
  const voiceName = voice.name.toLowerCase();
  const rank = PREFERRED_ENGLISH_VOICE_TOKENS.findIndex((token) => voiceName.includes(token));
  return rank === -1 ? Number.MAX_SAFE_INTEGER : rank;
}

function getPreferredVoice(
  voices: SpeechSynthesisVoice[],
  language: AppLanguage,
  preferredVoiceURI?: string
): SpeechSynthesisVoice | null {
  if (voices.length === 0) {
    return null;
  }

  if (preferredVoiceURI) {
    const explicit = voices.find((voice) => voice.voiceURI === preferredVoiceURI);

    if (explicit) {
      return explicit;
    }
  }

  if (language !== "en") {
    return voices[0] ?? null;
  }

  const ranked = [...voices].sort((left, right) => {
    const leftRank = getEnglishVoiceRank(left);
    const rightRank = getEnglishVoiceRank(right);
    return leftRank - rightRank;
  });

  return ranked[0] ?? null;
}

export function getSpeechVoiceOptions(language: AppLanguage): SpeechVoiceOption[] {
  return getMatchingVoices(language).map((voice) => ({
    voiceURI: voice.voiceURI,
    name: voice.name,
    lang: voice.lang,
    matchesLanguage: true
  }));
}

export function waitForVoices(timeoutMs = 4000): Promise<void> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    return Promise.resolve();
  }

  const synthesis = window.speechSynthesis;

  if (getAllVoices().length > 0) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let isDone = false;

    function finish(): void {
      if (isDone) {
        return;
      }

      isDone = true;
      synthesis.removeEventListener("voiceschanged", onVoicesChanged);
      resolve();
    }

    function onVoicesChanged(): void {
      finish();
    }

    synthesis.addEventListener("voiceschanged", onVoicesChanged);
    window.setTimeout(finish, timeoutMs);
  });
}

export function resolvePreferredVoice(
  language: AppLanguage,
  preferredVoiceURI?: string
): SpeechSynthesisVoice | null {
  const allVoices = getAllVoices();
  const matchingVoices = getMatchingVoices(language);
  const explicitPreferredVoice = preferredVoiceURI
    ? (matchingVoices.find((voice) => voice.voiceURI === preferredVoiceURI) ?? null)
    : null;

  return (
    explicitPreferredVoice ??
    getPreferredVoice(matchingVoices, language, preferredVoiceURI) ??
    getPreferredVoice(allVoices, language, preferredVoiceURI)
  );
}
