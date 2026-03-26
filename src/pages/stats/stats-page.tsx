import { Link } from "react-router-dom";
import { PlayerAvatar } from "../../entities/player/ui";
import { useLocaleText } from "../../features/i18n/model";
import { useStatsStore } from "../../store/stats-store";

export function StatsPage() {
  const { tr } = useLocaleText();
  const gamesPlayed = useStatsStore((state) => state.gamesPlayed);
  const winsByPlayerName = useStatsStore((state) => state.totalWinsByPlayerName);
  const history = useStatsStore((state) => state.history);
  const clearStats = useStatsStore((state) => state.clearStats);

  const sortedWins = Object.entries(winsByPlayerName).sort((left, right) => right[1] - left[1]);

  return (
    <main className="stats-page">
      <header>
        <h1>{tr("Статистика игр", "Game statistics")}</h1>
        <p>
          {tr(
            "История последних партий сохраняется между сессиями.",
            "Recent matches are saved between sessions."
          )}
        </p>
        <p>
          <Link to="/">{tr("Вернуться к подготовке", "Back to setup")}</Link>
        </p>
      </header>

      <section className="stats-page__card">
        <h2>{tr("Сводка", "Summary")}</h2>
        <p>
          {tr("Сыграно партий", "Games played")}: {gamesPlayed}
        </p>
        {sortedWins.length === 0 && (
          <p>{tr("Победы пока не зафиксированы.", "No wins recorded yet.")}</p>
        )}
        {sortedWins.length > 0 && (
          <ul>
            {sortedWins.map(([playerName, wins]) => (
              <li key={playerName}>
                {playerName}: {wins}
              </li>
            ))}
          </ul>
        )}
        <button className="stats-page__button" type="button" onClick={clearStats}>
          {tr("Очистить статистику", "Clear statistics")}
        </button>
      </section>

      <section className="stats-page__card">
        <h2>{tr("История партий", "Match history")}</h2>
        {history.length === 0 && <p>{tr("Пока нет записей.", "No records yet.")}</p>}
        {history.map((entry) => (
          <article className="stats-page__entry" key={entry.id}>
            <h3>{new Date(entry.playedAt).toLocaleString()}</h3>
            <p>
              {tr("Победители", "Winners")}: {entry.winnerNames.join(", ")}
            </p>
            <ol>
              {entry.scores.map((score) => (
                <li key={score.playerId}>
                  <PlayerAvatar
                    avatarId={score.avatarId}
                    customAvatarDataUrl={score.customAvatarDataUrl}
                    alt={tr("Аватар игрока", "Player avatar")}
                    size="sm"
                  />{" "}
                  {score.playerName}: {score.score}
                </li>
              ))}
            </ol>
          </article>
        ))}
      </section>
    </main>
  );
}
