import { Link } from "react-router-dom";
import { PLAYER_BUZZ_KEY_LABELS, type Player } from "../../../entities/player/model";
import { PlayerAvatar } from "../../../entities/player/ui";

interface PlayerSetupReadySectionProps {
  readyPlayers: Player[];
  tr: (ru: string, en: string) => string;
}

export function PlayerSetupReadySection({ readyPlayers, tr }: PlayerSetupReadySectionProps) {
  if (readyPlayers.length === 0) {
    return null;
  }

  return (
    <section className="setup__ready" aria-live="polite">
      <h3>{tr("Игроки готовы", "Players are ready")}</h3>
      <ul>
        {readyPlayers.map((player, index) => (
          <li key={`${player.name}-${player.buzzKey}-${index}`}>
            <PlayerAvatar
              avatarId={player.avatarId}
              customAvatarDataUrl={player.customAvatarDataUrl}
              alt={tr(`Аватар игрока ${index + 1}`, `Player ${index + 1} avatar`)}
              size="sm"
            />{" "}
            {tr(`Игрок ${index + 1}`, `Player ${index + 1}`)}: {player.name} (
            {PLAYER_BUZZ_KEY_LABELS[player.buzzKey]})
          </li>
        ))}
      </ul>
      <p>
        <Link className="setup__next-link setup__ready-link" to="/round/1/board">
          {tr("Перейти к табло первого раунда", "Go to round one board")}
        </Link>
      </p>
    </section>
  );
}
