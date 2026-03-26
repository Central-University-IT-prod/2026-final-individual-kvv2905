import {
  PLAYER_AVATAR_LABELS,
  PLAYER_AVATAR_OPTIONS,
  PLAYER_BUZZ_KEY_LABELS,
  PLAYER_NAME_MAX_LENGTH,
  type PlayerDraft
} from "../../../entities/player/model";
import { PlayerAvatar } from "../../../entities/player/ui";

interface PlayerSetupPlayerCardProps {
  draft: PlayerDraft;
  index: number;
  avatarError: string | null;
  nameError: string | null;
  shouldShowNameError: boolean;
  onAvatarChange: (index: number, avatarId: string) => void;
  onCustomAvatarChange: (index: number, file: File | null) => Promise<void>;
  onNameChange: (index: number, value: string) => void;
  onNameBlur: (index: number) => void;
  tr: (ru: string, en: string) => string;
}

export function PlayerSetupPlayerCard({
  draft,
  index,
  avatarError,
  nameError,
  shouldShowNameError,
  onAvatarChange,
  onCustomAvatarChange,
  onNameChange,
  onNameBlur,
  tr
}: PlayerSetupPlayerCardProps) {
  return (
    <li className="setup__player">
      <label className="setup__label" htmlFor={`player-name-${index + 1}`}>
        {tr(`Игрок ${index + 1}`, `Player ${index + 1}`)}
      </label>
      <span className="setup__key">
        {tr("Клавиша", "Key")}: {PLAYER_BUZZ_KEY_LABELS[draft.buzzKey]}
      </span>
      <div className="setup__avatar-preview">
        <PlayerAvatar
          avatarId={draft.avatarId}
          customAvatarDataUrl={draft.customAvatarDataUrl}
          size="lg"
          alt={tr(`Аватар игрока ${index + 1}`, `Player ${index + 1} avatar`)}
        />
      </div>
      <label className="setup__avatar-field" htmlFor={`player-avatar-${index + 1}`}>
        {tr("Аватар", "Avatar")}
      </label>
      <select
        id={`player-avatar-${index + 1}`}
        className="setup__select"
        value={draft.avatarId}
        onChange={(event) => onAvatarChange(index, event.target.value)}
        aria-label={tr(`Аватар игрока ${index + 1}`, `Avatar for player ${index + 1}`)}
      >
        {PLAYER_AVATAR_OPTIONS.map((avatarOption) => (
          <option value={avatarOption} key={avatarOption}>
            {PLAYER_AVATAR_LABELS[avatarOption]}
          </option>
        ))}
      </select>
      <label className="setup__avatar-upload" htmlFor={`player-avatar-upload-${index + 1}`}>
        {tr("Или загрузите своё изображение", "Or upload your own image")}
      </label>
      <input
        id={`player-avatar-upload-${index + 1}`}
        className="setup__input"
        type="file"
        accept="image/*"
        onChange={(event) => {
          void onCustomAvatarChange(index, event.target.files?.[0] ?? null);
          event.target.value = "";
        }}
      />
      {avatarError && (
        <p className="setup__error" role="alert">
          {avatarError}
        </p>
      )}
      <input
        id={`player-name-${index + 1}`}
        className="setup__input"
        type="text"
        value={draft.name}
        onChange={(event) => onNameChange(index, event.target.value)}
        onBlur={() => onNameBlur(index)}
        placeholder={tr("Введите имя", "Enter name")}
        autoComplete="off"
        maxLength={PLAYER_NAME_MAX_LENGTH}
      />
      {shouldShowNameError && nameError && (
        <p className="setup__error" role="alert">
          {nameError}
        </p>
      )}
    </li>
  );
}
