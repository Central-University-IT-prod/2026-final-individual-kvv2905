import type { AppLanguage } from "../../../store/preferences-store";
import type { SpeechVoiceOption } from "../../media/lib/speech";
import type { useI18n } from "../../i18n/model";

interface PreferencesSettingsPanelProps {
  language: AppLanguage;
  t: ReturnType<typeof useI18n>["t"];
  soundEnabled: boolean;
  soundVolume: number;
  ttsEnabled: boolean;
  ttsRate: number;
  ttsVoiceURI: string;
  animationsEnabled: boolean;
  voices: SpeechVoiceOption[];
  onLanguageChange: (language: AppLanguage) => void;
  onSoundEnabledChange: (enabled: boolean) => void;
  onSoundVolumeChange: (volume: number) => void;
  onTestSound: () => void;
  onTtsEnabledChange: (enabled: boolean) => void;
  onTtsVoiceChange: (voiceURI: string) => void;
  onTtsRateChange: (rate: number) => void;
  onAnimationsEnabledChange: (enabled: boolean) => void;
  onResetGame: () => void;
}

export function PreferencesSettingsPanel({
  language,
  t,
  soundEnabled,
  soundVolume,
  ttsEnabled,
  ttsRate,
  ttsVoiceURI,
  animationsEnabled,
  voices,
  onLanguageChange,
  onSoundEnabledChange,
  onSoundVolumeChange,
  onTestSound,
  onTtsEnabledChange,
  onTtsVoiceChange,
  onTtsRateChange,
  onAnimationsEnabledChange,
  onResetGame
}: PreferencesSettingsPanelProps) {
  return (
    <aside id="preferences-panel" className="preferences-panel" aria-label="Preferences">
      <div className="preferences-panel__links">
        <a className="preferences-panel__link" href="/">
          {t("nav.setup")}
        </a>
        <a className="preferences-panel__link" href="/stats">
          {t("nav.stats")}
        </a>
      </div>
      <label className="preferences-panel__control preferences-panel__control--split">
        <span>{t("settings.language")}</span>
        <select
          value={language}
          onChange={(event) => onLanguageChange(event.target.value as AppLanguage)}
        >
          <option value="en">EN</option>
          <option value="ru">RU</option>
        </select>
      </label>
      <label className="preferences-panel__control preferences-panel__control--checkbox">
        <input
          type="checkbox"
          checked={soundEnabled}
          onChange={(event) => onSoundEnabledChange(event.target.checked)}
        />
        <span>{t("settings.sound")}</span>
      </label>
      <label className="preferences-panel__control preferences-panel__control--split">
        <span>{t("settings.volume")}</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={soundVolume}
          disabled={!soundEnabled}
          onChange={(event) => onSoundVolumeChange(Number(event.target.value))}
        />
      </label>
      <button
        className="preferences-panel__button"
        type="button"
        disabled={!soundEnabled}
        onClick={onTestSound}
      >
        {language === "ru" ? "Проверить звук" : "Test sound"}
      </button>
      <label className="preferences-panel__control preferences-panel__control--checkbox">
        <input
          type="checkbox"
          checked={ttsEnabled}
          onChange={(event) => onTtsEnabledChange(event.target.checked)}
        />
        <span>{t("settings.tts")}</span>
      </label>
      <label className="preferences-panel__control preferences-panel__control--split">
        <span>{t("settings.voice")}</span>
        <select
          value={ttsVoiceURI}
          onChange={(event) => onTtsVoiceChange(event.target.value)}
          disabled={!ttsEnabled || voices.length === 0}
        >
          {voices.length === 0 && (
            <option value="">
              {language === "ru" ? "Нет доступных голосов" : "No voices available"}
            </option>
          )}
          {voices.map((voice) => (
            <option key={voice.voiceURI} value={voice.voiceURI}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </label>
      <label className="preferences-panel__control preferences-panel__control--split">
        <span>{t("settings.rate")}</span>
        <input
          type="range"
          min={0.7}
          max={1.3}
          step={0.05}
          value={ttsRate}
          disabled={!ttsEnabled}
          onChange={(event) => onTtsRateChange(Number(event.target.value))}
        />
      </label>
      <label className="preferences-panel__control preferences-panel__control--checkbox">
        <input
          type="checkbox"
          checked={animationsEnabled}
          onChange={(event) => onAnimationsEnabledChange(event.target.checked)}
        />
        <span>{t("settings.animations")}</span>
      </label>
      <button className="preferences-panel__button" type="button" onClick={onResetGame}>
        {t("settings.reset")}
      </button>
    </aside>
  );
}
