import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { STORE_KEYS, STORE_SCHEMA_VERSION } from "./persist.constants";

interface DevStoreState {
  isEnabled: boolean;
  setEnabled: (enabled: boolean) => void;
  toggleEnabled: () => void;
}

export const useDevStore = create<DevStoreState>()(
  persist(
    (set) => ({
      isEnabled: false,
      setEnabled: (enabled) => set(() => ({ isEnabled: enabled })),
      toggleEnabled: () =>
        set((state) => ({
          isEnabled: !state.isEnabled
        }))
    }),
    {
      name: STORE_KEYS.dev,
      version: STORE_SCHEMA_VERSION,
      storage: createJSONStorage(() => localStorage)
    }
  )
);
