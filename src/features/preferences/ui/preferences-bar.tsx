import { useState } from "react";
import { useI18n } from "../../i18n/model";
import { useDevStore } from "../../../store/dev-store";
import { usePreferencesStore } from "../../../store/preferences-store";
import { RESET_GAME_STORAGE_KEYS } from "../../../store/persist.constants";
import { useFinalStore } from "../../../store/final-store";
import { useRoundOneStore } from "../../../store/round-one-store";
import { useRoundTwoStore } from "../../../store/round-two-store";
import { useSetupStore } from "../../../store/setup-store";
import { playGameSound, unlockAudioContext } from "../../media/lib/game-sounds";
import { usePreferencesVoices } from "../model";
import { PreferencesSettingsPanel } from "./preferences-settings-panel";

function getSettingsButtonLabel(language: "en" | "ru", isOpen: boolean): string {
  if (isOpen) {
    return language === "ru" ? "Закрыть настройки" : "Close settings";
  }

  return language === "ru" ? "Настройки" : "Settings";
}

export function PreferencesBar() {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const language = usePreferencesStore((state) => state.language);
  const setLanguage = usePreferencesStore((state) => state.setLanguage);
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const setSoundEnabled = usePreferencesStore((state) => state.setSoundEnabled);
  const soundVolume = usePreferencesStore((state) => state.soundVolume);
  const setSoundVolume = usePreferencesStore((state) => state.setSoundVolume);
  const ttsEnabled = usePreferencesStore((state) => state.ttsEnabled);
  const setTtsEnabled = usePreferencesStore((state) => state.setTtsEnabled);
  const ttsRate = usePreferencesStore((state) => state.ttsRate);
  const setTtsRate = usePreferencesStore((state) => state.setTtsRate);
  const ttsVoiceURI = usePreferencesStore((state) => state.ttsVoiceURI);
  const setTtsVoiceURI = usePreferencesStore((state) => state.setTtsVoiceURI);
  const animationsEnabled = usePreferencesStore((state) => state.animationsEnabled);
  const setAnimationsEnabled = usePreferencesStore((state) => state.setAnimationsEnabled);
  const resetPreferences = usePreferencesStore((state) => state.resetPreferences);
  const resetSetup = useSetupStore((state) => state.resetSetup);
  const resetRoundOne = useRoundOneStore((state) => state.resetRoundOne);
  const resetRoundTwo = useRoundTwoStore((state) => state.resetRoundTwo);
  const resetFinal = useFinalStore((state) => state.resetFinal);
  const setDevEnabled = useDevStore((state) => state.setEnabled);
  const voices = usePreferencesVoices(language, ttsVoiceURI, setTtsVoiceURI);

  async function onTestSound(): Promise<void> {
    await unlockAudioContext();
    playGameSound("special", soundVolume);
  }

  async function onOpenSettings(): Promise<void> {
    await unlockAudioContext();
    setIsOpen((previous) => !previous);
  }

  function onResetGame(): void {
    const shouldReset = window.confirm(
      language === "ru"
        ? "Сбросить текущую игру и начать заново?"
        : "Reset the current game and start over?"
    );

    if (!shouldReset) {
      return;
    }

    resetSetup();
    resetRoundOne();
    resetRoundTwo();
    resetFinal();
    resetPreferences();
    setDevEnabled(false);

    for (const storageKey of RESET_GAME_STORAGE_KEYS) {
      localStorage.removeItem(storageKey);
    }

    setIsOpen(false);
    window.location.replace("/");
  }

  return (
    <>
      <button
        className="preferences-panel__toggle"
        type="button"
        onClick={onOpenSettings}
        aria-expanded={isOpen}
        aria-controls="preferences-panel"
      >
        {getSettingsButtonLabel(language, isOpen)}
      </button>

      {isOpen && (
        <PreferencesSettingsPanel
          language={language}
          t={t}
          soundEnabled={soundEnabled}
          soundVolume={soundVolume}
          ttsEnabled={ttsEnabled}
          ttsRate={ttsRate}
          ttsVoiceURI={ttsVoiceURI}
          animationsEnabled={animationsEnabled}
          voices={voices}
          onLanguageChange={setLanguage}
          onSoundEnabledChange={setSoundEnabled}
          onSoundVolumeChange={setSoundVolume}
          onTestSound={() => {
            void onTestSound();
          }}
          onTtsEnabledChange={setTtsEnabled}
          onTtsVoiceChange={setTtsVoiceURI}
          onTtsRateChange={setTtsRate}
          onAnimationsEnabledChange={setAnimationsEnabled}
          onResetGame={onResetGame}
        />
      )}
    </>
  );
}
