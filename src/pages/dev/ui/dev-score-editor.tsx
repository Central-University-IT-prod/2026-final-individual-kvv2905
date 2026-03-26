import type { FormEvent, Dispatch, SetStateAction } from "react";
import type { Player } from "../../../entities/player/model";

interface DevScoreEditorProps {
  players: Player[];
  draftScores: Record<string, string>;
  setDraftScores: Dispatch<SetStateAction<Record<string, string>>>;
  onSubmitScore: (event: FormEvent<HTMLFormElement>, playerId: string) => void;
  onApplyScoreDelta: (playerId: string, scoreDelta: number) => void;
  tr: (ru: string, en: string) => string;
}

export function DevScoreEditor({
  players,
  draftScores,
  setDraftScores,
  onSubmitScore,
  onApplyScoreDelta,
  tr
}: DevScoreEditorProps) {
  return (
    <section className="dev-page__card" aria-label={tr("Редактор очков", "Score editor")}>
      <h2>{tr("Редактирование очков", "Score editing")}</h2>
      {players.length === 0 && (
        <p className="dev-page__hint">
          {tr("Игроки ещё не подготовлены.", "Players are not configured yet.")}
        </p>
      )}
      {players.map((player) => (
        <form
          className="dev-page__row"
          key={player.id}
          onSubmit={(event) => onSubmitScore(event, player.id)}
        >
          <span>
            {player.name}: <strong>{player.score}</strong>
          </span>
          <input
            className="dev-page__input"
            type="number"
            value={draftScores[player.id] ?? ""}
            onChange={(event) =>
              setDraftScores((state) => ({
                ...state,
                [player.id]: event.target.value
              }))
            }
          />
          <button className="dev-page__button dev-page__button--primary" type="submit">
            {tr("Установить счёт", "Set score")}
          </button>
          <button
            className="dev-page__button"
            type="button"
            onClick={() => onApplyScoreDelta(player.id, -100)}
          >
            -100
          </button>
          <button
            className="dev-page__button"
            type="button"
            onClick={() => onApplyScoreDelta(player.id, 100)}
          >
            +100
          </button>
        </form>
      ))}
    </section>
  );
}
