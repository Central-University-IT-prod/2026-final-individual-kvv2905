import { useNavigate } from "react-router-dom";
import { PlayerAvatar } from "../../entities/player/ui";
import { useLocaleText } from "../../features/i18n/model";
import { useSetupStore } from "../../store/setup-store";
import { useFinalStore } from "../../store/final-store";

export function FinalEntryPage() {
  const { tr } = useLocaleText();
  const navigate = useNavigate();
  const players = useSetupStore((state) => state.readyPlayers);
  const startFinal = useFinalStore((state) => state.startFinal);
  const finalists = players.filter((player) => player.score > 0);
  const ranking = [...players].sort(
    (leftPlayer, rightPlayer) => rightPlayer.score - leftPlayer.score
  );

  function onStartFinal(): void {
    startFinal(finalists.map((player) => player.id));
    navigate("/final/play");
  }

  return (
    <main className="final-entry">
      <header className="final-entry__header">
        <h1>{tr("Финальный раунд", "Final round")}</h1>
        <p>
          {tr(
            "В финал проходят игроки с положительным счётом.",
            "Players with positive score join the final round."
          )}
        </p>
      </header>

      {finalists.length > 0 && (
        <section className="final-entry__card" aria-label={tr("Участники финала", "Finalists")}>
          <h2>{tr("Участники финала", "Finalists")}</h2>
          <ul>
            {finalists.map((player) => (
              <li key={player.id}>
                <PlayerAvatar
                  avatarId={player.avatarId}
                  customAvatarDataUrl={player.customAvatarDataUrl}
                  alt={tr("Аватар игрока", "Player avatar")}
                  size="sm"
                />{" "}
                {player.name}: {player.score}
              </li>
            ))}
          </ul>
          <div className="final-entry__actions">
            <button className="final-entry__button" type="button" onClick={onStartFinal}>
              {tr("Начать финальный раунд", "Start final round")}
            </button>
          </div>
        </section>
      )}

      {finalists.length === 0 && (
        <section
          className="final-entry__card"
          aria-label={tr("Финал не проводится", "Final round is skipped")}
        >
          <h2>{tr("Финал не проводится", "Final round is skipped")}</h2>
          <p>
            {tr(
              "Ни один игрок не набрал положительное количество очков.",
              "No player has a positive score."
            )}
          </p>
          <h3>{tr("Итоговый рейтинг", "Final ranking")}</h3>
          <ol>
            {ranking.map((player) => (
              <li key={player.id}>
                <PlayerAvatar
                  avatarId={player.avatarId}
                  customAvatarDataUrl={player.customAvatarDataUrl}
                  alt={tr("Аватар игрока", "Player avatar")}
                  size="sm"
                />{" "}
                {player.name}: {player.score}
              </li>
            ))}
          </ol>
          <div className="final-entry__actions">
            <button
              className="final-entry__button"
              type="button"
              onClick={() => navigate("/result")}
            >
              {tr("Показать итог игры", "Show game result")}
            </button>
          </div>
        </section>
      )}

      <div className="final-entry__actions">
        <button
          className="final-entry__button"
          type="button"
          onClick={() => navigate("/round/2/summary")}
        >
          {tr("Назад к итогам раунда 2", "Back to round 2 summary")}
        </button>
      </div>
    </main>
  );
}
