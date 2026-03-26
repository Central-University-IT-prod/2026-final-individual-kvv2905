import { Link, Navigate } from "react-router-dom";
import { PlayerAvatar } from "../../entities/player/ui";
import { useLocaleText } from "../../features/i18n/model";
import { ROUND_ONE_TOTAL_QUESTIONS } from "../../entities/round/model";
import { useRoundOneStore } from "../../store/round-one-store";
import { useSetupStore } from "../../store/setup-store";

export function RoundOneSummaryPage() {
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const playedQuestionIds = useRoundOneStore((state) => state.playedQuestionIds);
  const isRoundFinished = playedQuestionIds.length >= ROUND_ONE_TOTAL_QUESTIONS;

  if (!isRoundFinished) {
    return <Navigate to="/round/1/board" replace />;
  }

  const ranking = [...players].sort(
    (leftPlayer, rightPlayer) => rightPlayer.score - leftPlayer.score
  );

  return (
    <main className="round-summary">
      <header className="round-summary__header">
        <h1>{tr("Итоги первого раунда", "First round summary")}</h1>
        <p>{tr("Все вопросы первого раунда сыграны.", "All first round questions are played.")}</p>
      </header>

      <section
        className="round-summary__scores"
        aria-label={tr("Текущие очки игроков", "Current players score")}
      >
        <h2>{tr("Текущий счёт", "Current score")}</h2>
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

      <div className="round-summary__actions">
        <Link className="round-summary__button" to="/round/2/board">
          {tr("Перейти ко второму раунду", "Go to round two")}
        </Link>
      </div>
    </main>
  );
}
