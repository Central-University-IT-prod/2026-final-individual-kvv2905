import { Link, Navigate } from "react-router-dom";
import { PlayerAvatar } from "../../entities/player/ui";
import { useLocaleText } from "../../features/i18n/model";
import { ROUND_TWO_TOTAL_QUESTIONS } from "../../entities/round/model";
import { useRoundTwoStore } from "../../store/round-two-store";
import { useSetupStore } from "../../store/setup-store";

export function RoundTwoSummaryPage() {
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const playedQuestionIds = useRoundTwoStore((state) => state.playedQuestionIds);
  const isRoundFinished = playedQuestionIds.length >= ROUND_TWO_TOTAL_QUESTIONS;

  if (!isRoundFinished) {
    return <Navigate to="/round/2/board" replace />;
  }

  const ranking = [...players].sort(
    (leftPlayer, rightPlayer) => rightPlayer.score - leftPlayer.score
  );

  return (
    <main className="round-summary">
      <header className="round-summary__header">
        <h1>{tr("Итоги второго раунда", "Second round summary")}</h1>
        <p>
          {tr(
            "После этого этапа определяется состав финала.",
            "After this stage, final participants are selected."
          )}
        </p>
      </header>

      <section
        className="round-summary__scores"
        aria-label={tr("Итоги после второго раунда", "Results after round two")}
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
        <Link className="round-summary__button" to="/final">
          {tr("Перейти в финал", "Go to final")}
        </Link>
      </div>
    </main>
  );
}
