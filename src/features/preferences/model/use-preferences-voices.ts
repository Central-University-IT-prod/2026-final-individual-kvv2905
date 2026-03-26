import { useEffect, useMemo, useState } from "react";
import type { AppLanguage } from "../../../store/preferences-store";
import { getSpeechVoiceOptions, type SpeechVoiceOption } from "../../media/lib/speech";

export function usePreferencesVoices(
  language: AppLanguage,
  ttsVoiceURI: string,
  setTtsVoiceURI: (voiceURI: string) => void
): SpeechVoiceOption[] {
  const [voicesVersion, setVoicesVersion] = useState(0);

  const voices = useMemo(() => {
    void voicesVersion;
    return getSpeechVoiceOptions(language);
  }, [language, voicesVersion]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }

    const onVoicesChanged = () => setVoicesVersion((version) => version + 1);
    onVoicesChanged();
    window.speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
    };
  }, []);

  useEffect(() => {
    const firstVoice = voices[0];
    if (!firstVoice) {
      if (ttsVoiceURI) {
        setTtsVoiceURI("");
      }
      return;
    }

    if (!ttsVoiceURI) {
      setTtsVoiceURI(firstVoice.voiceURI);
      return;
    }

    if (!voices.some((voice) => voice.voiceURI === ttsVoiceURI)) {
      setTtsVoiceURI(firstVoice.voiceURI);
    }
  }, [setTtsVoiceURI, ttsVoiceURI, voices]);

  return voices;
}
