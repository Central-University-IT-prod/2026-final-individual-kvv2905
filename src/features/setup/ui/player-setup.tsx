import { FormEvent, useMemo, useState } from "react";
import {
  type BuiltInPlayerAvatarId,
  type PlayerBuzzKey,
  PLAYER_NAME_MAX_LENGTH,
  getPlayerKeysError,
  getPlayerNameError
} from "../../../entities/player/model";
import { useLocaleText } from "../../../features/i18n/model";
import { useRoundOneStore } from "../../../store/round-one-store";
import { useRoundTwoStore } from "../../../store/round-two-store";
import { useFinalStore } from "../../../store/final-store";
import { useDevStore } from "../../../store/dev-store";
import { useSetupStore } from "../../../store/setup-store";
import { readCustomAvatar } from "../model";
import { QuestionPackManager } from "./question-pack-manager";
import { PlayerSetupDevToggle } from "./player-setup-dev-toggle";
import { PlayerSetupForm } from "./player-setup-form";
import { PlayerSetupReadySection } from "./player-setup-ready-section";

function updateAvatarErrorByIndex(
  previousErrors: Array<string | null>,
  index: number,
  nextError: string | null
): Array<string | null> {
  return previousErrors.map((currentError, currentIndex) =>
    currentIndex === index ? nextError : currentError
  );
}

export function PlayerSetup() {
  const { language, tr } = useLocaleText();
  const drafts = useSetupStore((state) => state.drafts);
  const phase = useSetupStore((state) => state.phase);
  const readyPlayers = useSetupStore((state) => state.readyPlayers);
  const setPlayerName = useSetupStore((state) => state.setPlayerName);
  const setPlayerBuzzKey = useSetupStore((state) => state.setPlayerBuzzKey);
  const setPlayerAvatar = useSetupStore((state) => state.setPlayerAvatar);
  const setCustomPlayerAvatar = useSetupStore((state) => state.setCustomPlayerAvatar);
  const startGame = useSetupStore((state) => state.startGame);
  const resetRoundOne = useRoundOneStore((state) => state.resetRoundOne);
  const resetRoundTwo = useRoundTwoStore((state) => state.resetRoundTwo);
  const resetFinal = useFinalStore((state) => state.resetFinal);
  const isDevEnabled = useDevStore((state) => state.isEnabled);
  const setDevEnabled = useDevStore((state) => state.setEnabled);
  const [touched, setTouched] = useState<boolean[]>(drafts.map(() => false));
  const [avatarErrors, setAvatarErrors] = useState<Array<string | null>>(drafts.map(() => null));
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const nameErrors = useMemo(
    () => drafts.map((draft) => getPlayerNameError(draft.name, language)),
    [drafts, language]
  );
  const keyError = useMemo(() => getPlayerKeysError(drafts, language), [drafts, language]);

  function onNameChange(index: number, value: string): void {
    setPlayerName(index, value);
  }

  function onKeyChange(index: number, keyValue: string): void {
    setPlayerBuzzKey(index, keyValue as PlayerBuzzKey);
  }

  function onNameBlur(index: number): void {
    setTouched((previousTouched) =>
      previousTouched.map((isTouched, touchedIndex) => (touchedIndex === index ? true : isTouched))
    );
  }

  function onAvatarChange(index: number, avatarId: string): void {
    setPlayerAvatar(index, avatarId as BuiltInPlayerAvatarId);
    setAvatarErrors((previous) => updateAvatarErrorByIndex(previous, index, null));
  }

  async function onCustomAvatarChange(index: number, file: File | null): Promise<void> {
    if (!file) {
      return;
    }

    try {
      const imageDataUrl = await readCustomAvatar(file, tr);
      setCustomPlayerAvatar(index, imageDataUrl);
      setAvatarErrors((previous) => updateAvatarErrorByIndex(previous, index, null));
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : tr("Не удалось прочитать файл изображения.", "Could not read the image file.");
      setAvatarErrors((previous) => updateAvatarErrorByIndex(previous, index, errorMessage));
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setSubmitAttempted(true);

    const hasErrors = nameErrors.some((error) => error !== null) || keyError !== null;

    if (hasErrors) {
      return;
    }

    resetRoundOne();
    resetRoundTwo();
    resetFinal();
    startGame();
  }

  return (
    <main className="setup">
      <h1 className="setup__heading">{tr("Своя игра", "Your Game")}</h1>
      <h2 className="setup__title">{tr("Подготовка игроков", "Player setup")}</h2>
      <PlayerSetupDevToggle isDevEnabled={isDevEnabled} setDevEnabled={setDevEnabled} tr={tr} />
      <QuestionPackManager />

      <PlayerSetupForm
        drafts={drafts}
        touched={touched}
        avatarErrors={avatarErrors}
        nameErrors={nameErrors}
        keyError={keyError}
        submitAttempted={submitAttempted}
        onSubmit={onSubmit}
        onKeyChange={onKeyChange}
        onAvatarChange={onAvatarChange}
        onCustomAvatarChange={onCustomAvatarChange}
        onNameChange={onNameChange}
        onNameBlur={onNameBlur}
        tr={tr}
      />

      {phase === "ready" ? <PlayerSetupReadySection readyPlayers={readyPlayers} tr={tr} /> : null}
      <p className="setup__hint">
        {tr(
          `Ограничение длины имени: до ${PLAYER_NAME_MAX_LENGTH} символов.`,
          `Name length limit: up to ${PLAYER_NAME_MAX_LENGTH} characters.`
        )}
      </p>
    </main>
  );
}
