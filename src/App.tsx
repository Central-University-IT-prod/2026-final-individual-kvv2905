import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { appRouter } from "./app/router/app-router";
import { DevScoreDock } from "./features/dev/ui/dev-score-dock";
import { unlockAudioContext } from "./features/media/lib/game-sounds";
import { primeSpeechSynthesis } from "./features/media/lib/speech";
import { PreferencesBar } from "./features/preferences/ui/preferences-bar";
import { usePreferencesStore } from "./store/preferences-store";

function App() {
  const animationsEnabled = usePreferencesStore((state) => state.animationsEnabled);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-animations",
      animationsEnabled ? "enabled" : "disabled"
    );
  }, [animationsEnabled]);

  useEffect(() => {
    const unlock = () => {
      void unlockAudioContext();
      primeSpeechSynthesis();
    };

    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  return (
    <>
      <RouterProvider router={appRouter} />
      <PreferencesBar />
      <DevScoreDock />
    </>
  );
}

export default App;
