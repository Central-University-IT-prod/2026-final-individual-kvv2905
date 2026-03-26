import {
  PLAYER_BUZZ_KEY_LABELS,
  PLAYER_BUZZ_KEY_OPTIONS,
  type PlayerDraft
} from "../../../entities/player/model";

interface PlayerSetupKeysPanelProps {
  drafts: PlayerDraft[];
  submitAttempted: boolean;
  keyError: string | null;
  onKeyChange: (index: number, keyValue: string) => void;
  tr: (ru: string, en: string) => string;
}

export function PlayerSetupKeysPanel({
  drafts,
  submitAttempted,
  keyError,
  onKeyChange,
  tr
}: PlayerSetupKeysPanelProps) {
  return (
    <section className="setup__keys-panel">
      <h3 className="setup__keys-title">{tr("Назначение клавиш", "Key bindings")}</h3>
      <ul className="setup__keys-list">
        {drafts.map((draft, index) => (
          <li className="setup__keys-item" key={`key-${index + 1}`}>
            <span>{tr(`Игрок ${index + 1}`, `Player ${index + 1}`)}</span>
            <select
              className="setup__select"
              value={draft.buzzKey}
              onChange={(event) => onKeyChange(index, event.target.value)}
              aria-label={tr(`Клавиша для игрока ${index + 1}`, `Key for player ${index + 1}`)}
            >
              {PLAYER_BUZZ_KEY_OPTIONS.map((keyOption) => (
                <option value={keyOption} key={keyOption}>
                  {PLAYER_BUZZ_KEY_LABELS[keyOption]}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
      {submitAttempted && keyError && (
        <p className="setup__error" role="alert">
          {keyError}
        </p>
      )}
    </section>
  );
}
