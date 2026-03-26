import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

export type AppLanguage = "en" | "ru";

interface PreferencesStoreState {
  language: AppLanguage;
  soundEnabled: boolean;
  soundVolume: number;
  ttsEnabled: boolean;
  ttsRate: number;
  ttsVoiceURI: string;
  animationsEnabled: boolean;
  setLanguage: (language: AppLanguage) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setSoundVolume: (volume: number) => void;
  setTtsEnabled: (enabled: boolean) => void;
  setTtsRate: (rate: number) => void;
  setTtsVoiceURI: (voiceURI: string) => void;
  setAnimationsEnabled: (enabled: boolean) => void;
  resetPreferences: () => void;
}

const DEFAULT_PREFERENCES: Omit<
  PreferencesStoreState,
  | "setLanguage"
  | "setSoundEnabled"
  | "setSoundVolume"
  | "setTtsEnabled"
  | "setTtsRate"
  | "setTtsVoiceURI"
  | "setAnimationsEnabled"
  | "resetPreferences"
> = {
  language: "en",
  soundEnabled: true,
  soundVolume: 0.7,
  ttsEnabled: false,
  ttsRate: 1,
  ttsVoiceURI: "",
  animationsEnabled: true
};

export const usePreferencesStore = create<PreferencesStoreState>()(
  persist(
    (set) => ({
      ...DEFAULT_PREFERENCES,
      setLanguage: (language) => set(() => ({ language })),
      setSoundEnabled: (soundEnabled) => set(() => ({ soundEnabled })),
      setSoundVolume: (soundVolume) =>
        set(() => ({
          soundVolume: Math.min(Math.max(soundVolume, 0), 1)
        })),
      setTtsEnabled: (ttsEnabled) => set(() => ({ ttsEnabled })),
      setTtsRate: (ttsRate) =>
        set(() => ({
          ttsRate: Math.min(Math.max(ttsRate, 0.7), 1.3)
        })),
      setTtsVoiceURI: (ttsVoiceURI) => set(() => ({ ttsVoiceURI })),
      setAnimationsEnabled: (animationsEnabled) => set(() => ({ animationsEnabled })),
      resetPreferences: () => set(() => ({ ...DEFAULT_PREFERENCES }))
    }),
    {
      name: STORE_KEYS.preferences,
      version: STORE_SCHEMA_VERSION,
      migrate: (persistedState) => {
        return {
          ...DEFAULT_PREFERENCES,
          ...(persistedState as Partial<typeof DEFAULT_PREFERENCES> | undefined)
        };
      },
      storage: createJSONStorage(() => localStorage)
    }
  )
);
