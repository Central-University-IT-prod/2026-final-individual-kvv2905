import { usePreferencesStore } from "../../../store/preferences-store";

type TranslationKey =
  | "app.title"
  | "nav.setup"
  | "nav.stats"
  | "settings.language"
  | "settings.sound"
  | "settings.volume"
  | "settings.tts"
  | "settings.voice"
  | "settings.rate"
  | "settings.animations"
  | "settings.reset";

const TRANSLATIONS: Record<TranslationKey, { en: string; ru: string }> = {
  "app.title": { en: "Your Game", ru: "Своя игра" },
  "nav.setup": { en: "Setup", ru: "Подготовка" },
  "nav.stats": { en: "Stats", ru: "Статистика" },
  "settings.language": { en: "Language", ru: "Язык" },
  "settings.sound": { en: "Sound", ru: "Звук" },
  "settings.volume": { en: "Volume", ru: "Громкость" },
  "settings.tts": { en: "Speech", ru: "Озвучка" },
  "settings.voice": { en: "Voice", ru: "Голос" },
  "settings.rate": { en: "Rate", ru: "Скорость" },
  "settings.animations": { en: "Animations", ru: "Анимации" },
  "settings.reset": { en: "Reset game", ru: "Сбросить игру" }
};

export function useI18n() {
  const language = usePreferencesStore((state) => state.language);

  function t(key: TranslationKey): string {
    return TRANSLATIONS[key][language];
  }

  return {
    language,
    t
  };
}
