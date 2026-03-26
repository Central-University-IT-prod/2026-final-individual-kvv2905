import { FormEvent, useEffect, useMemo, useState } from "react";
import { useLocaleText } from "../../i18n/model";
import { useDevStore } from "../../../store/dev-store";
import { useSetupStore } from "../../../store/setup-store";

export function DevScoreDock() {
  const { tr } = useLocaleText();
  const isEnabled = useDevStore((state) => state.isEnabled);
  const setEnabled = useDevStore((state) => state.setEnabled);
  const players = useSetupStore((state) => state.readyPlayers);
  const applyScoreDelta = useSetupStore((state) => state.applyScoreDelta);
  const [isOpen, setIsOpen] = useState(false);
  const [draftScores, setDraftScores] = useState<Record<string, string>>({});

  const playersById = useMemo(
    () => Object.fromEntries(players.map((player) => [player.id, player])),
    [players]
  );

  useEffect(() => {
    setDraftScores(
      Object.fromEntries(players.map((player) => [player.id, player.score.toString()]))
    );
  }, [players]);

  if (!isEnabled) {
    return null;
  }

  if (!isOpen) {
    return (
      <button
        className="dev-dock-toggle"
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={tr("Открыть dev tools", "Open dev tools")}
      >
        Dev
      </button>
    );
  }

  function setPlayerScore(playerId: string): void {
    const player = playersById[playerId];

    if (!player) {
      return;
    }

    const nextScore = Number.parseInt(draftScores[playerId] ?? "", 10);

    if (Number.isNaN(nextScore)) {
      return;
    }

    const scoreDelta = nextScore - player.score;
    applyScoreDelta(playerId, scoreDelta);
  }

  function nudgePlayerScore(playerId: string, delta: number): void {
    applyScoreDelta(playerId, delta);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>, playerId: string): void {
    event.preventDefault();
    setPlayerScore(playerId);
  }

  return (
    <aside className="dev-dock" aria-label="Dev tools">
      <div className="dev-dock__header">
        <p>Dev-mode</p>
        <div className="dev-dock__header-actions">
          <button className="dev-dock__button" type="button" onClick={() => setIsOpen(false)}>
            {tr("Свернуть", "Collapse")}
          </button>
          <button className="dev-dock__button" type="button" onClick={() => setEnabled(false)}>
            {tr("Выкл", "Off")}
          </button>
        </div>
      </div>
      <a className="dev-dock__link" href="/dev">
        {tr("Открыть /dev", "Open /dev")}
      </a>
      {players.length === 0 && (
        <p className="dev-dock__hint">
          {tr("Сначала подготовьте игроков.", "Set up players first.")}
        </p>
      )}
      {players.map((player) => (
        <section className="dev-dock__player" key={player.id}>
          <p>
            {player.name}: <strong>{player.score}</strong>
          </p>
          <form className="dev-dock__form" onSubmit={(event) => onSubmit(event, player.id)}>
            <input
              className="dev-dock__input"
              type="number"
              value={draftScores[player.id] ?? ""}
              onChange={(event) =>
                setDraftScores((state) => ({
                  ...state,
                  [player.id]: event.target.value
                }))
              }
            />
            <button className="dev-dock__button dev-dock__button--primary" type="submit">
              {tr("Установить", "Set")}
            </button>
          </form>
          <div className="dev-dock__actions">
            <button
              className="dev-dock__button"
              type="button"
              onClick={() => nudgePlayerScore(player.id, -100)}
            >
              -100
            </button>
            <button
              className="dev-dock__button"
              type="button"
              onClick={() => nudgePlayerScore(player.id, 100)}
            >
              +100
            </button>
          </div>
        </section>
      ))}
    </aside>
  );
}
