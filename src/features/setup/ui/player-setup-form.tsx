import type { FormEvent } from "react";
import type { PlayerDraft } from "../../../entities/player/model";
import { PlayerSetupKeysPanel } from "./player-setup-keys-panel";
import { PlayerSetupPlayerCard } from "./player-setup-player-card";

interface PlayerSetupFormProps {
  drafts: PlayerDraft[];
  touched: boolean[];
  avatarErrors: Array<string | null>;
  nameErrors: Array<string | null>;
  keyError: string | null;
  submitAttempted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onKeyChange: (index: number, keyValue: string) => void;
  onAvatarChange: (index: number, avatarId: string) => void;
  onCustomAvatarChange: (index: number, file: File | null) => Promise<void>;
  onNameChange: (index: number, value: string) => void;
  onNameBlur: (index: number) => void;
  tr: (ru: string, en: string) => string;
}

export function PlayerSetupForm({
  drafts,
  touched,
  avatarErrors,
  nameErrors,
  keyError,
  submitAttempted,
  onSubmit,
  onKeyChange,
  onAvatarChange,
  onCustomAvatarChange,
  onNameChange,
  onNameBlur,
  tr
}: PlayerSetupFormProps) {
  return (
    <form className="setup__form" onSubmit={onSubmit} noValidate>
      <PlayerSetupKeysPanel
        drafts={drafts}
        submitAttempted={submitAttempted}
        keyError={keyError}
        onKeyChange={onKeyChange}
        tr={tr}
      />

      <ul className="setup__players">
        {drafts.map((draft, index) => (
          <PlayerSetupPlayerCard
            key={`player-${index + 1}`}
            draft={draft}
            index={index}
            avatarError={avatarErrors[index] ?? null}
            nameError={nameErrors[index] ?? null}
            shouldShowNameError={touched[index] || submitAttempted}
            onAvatarChange={onAvatarChange}
            onCustomAvatarChange={onCustomAvatarChange}
            onNameChange={onNameChange}
            onNameBlur={onNameBlur}
            tr={tr}
          />
        ))}
      </ul>

      <button className="setup__button" type="submit">
        {tr("Сохранить игроков", "Save players")}
      </button>
    </form>
  );
}
