import { usePreferencesStore } from "../../../store/preferences-store";

export function useLocaleText() {
  const language = usePreferencesStore((state) => state.language);

  function tr(ru: string, en: string): string {
    return language === "ru" ? ru : en;
  }

  return {
    language,
    tr
  };
}
