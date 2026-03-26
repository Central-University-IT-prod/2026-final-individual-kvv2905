import { useEffect } from "react";
import { Link } from "react-router-dom";
import { PlayerAvatar } from "../../entities/player/ui";
import { useLocaleText } from "../../features/i18n/model";
import { useSetupStore } from "../../store/setup-store";
import { useStatsStore } from "../../store/stats-store";

export function FinalResultPage() {
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const recordGame = useStatsStore((state) => state.recordGame);
  const ranking = [...players].sort(
    (leftPlayer, rightPlayer) => rightPlayer.score - leftPlayer.score
  );
  const winnerScore = ranking[0]?.score ?? 0;
  const winners = ranking.filter((player) => player.score === winnerScore);

  useEffect(() => {
    recordGame(ranking);
  }, [ranking, recordGame]);

  return (
    <main className="final-result">
      <header className="final-result__header">
        <h1>{tr("Итоги игры", "Game result")}</h1>
        {winners.length === 1 && (
          <p>
            {tr("Победитель", "Winner")}: <strong>{winners[0]?.name}</strong>
          </p>
        )}
        {winners.length > 1 && (
          <p>
            {tr("Ничья между", "Tie between")}:{" "}
            <strong>{winners.map((winner) => winner.name).join(", ")}</strong>
          </p>
        )}
      </header>

      <section className="final-result__scores" aria-label={tr("Финальные очки", "Final scores")}>
        <h2>{tr("Финальный счёт", "Final score")}</h2>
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
      </section>

      <div className="final-result__actions">
        <Link className="final-result__button" to="/">
          {tr("Новая игра", "New game")}
        </Link>
        <Link className="final-result__button" to="/stats">
          {tr("Статистика", "Stats")}
        </Link>
      </div>
    </main>
  );
}
