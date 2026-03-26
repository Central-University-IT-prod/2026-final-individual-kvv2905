import { Link } from "react-router-dom";
import { PLAYER_BUZZ_KEY_LABELS, type Player } from "../../../entities/player/model";
import { PlayerAvatar } from "../../../entities/player/ui";
import type { RoundBoardLabels } from "./round-board.types";

interface RoundBoardPlayersSectionProps {
  playersAriaLabel: string;
  players: Player[];
  chooserPlayerId: string | null;
  labels: RoundBoardLabels;
}

export function RoundBoardPlayersSection({
  playersAriaLabel,
  players,
  chooserPlayerId,
  labels
}: RoundBoardPlayersSectionProps) {
  const chooserPlayer = players.find((player) => player.id === chooserPlayerId) ?? null;

  return (
    <section className="round-board__players" aria-label={playersAriaLabel}>
      <h2>{labels.playersTitle}</h2>
      {chooserPlayer && (
        <p className="round-board__chooser">
          {labels.chooserLabel}: <strong>{chooserPlayer.name}</strong>
        </p>
      )}
      {players.length === 0 && (
        <p>
          {labels.noPlayersMessage} <Link to="/">{labels.backToSetupLabel}</Link>
        </p>
      )}
      {players.length > 0 && (
        <ul className="round-board__players-list">
          {players.map((player) => (
            <li
              key={player.id}
              className={`round-board__player-card ${player.id === chooserPlayerId ? "round-board__player-card--active" : ""}`}
            >
              <PlayerAvatar
                avatarId={player.avatarId}
                customAvatarDataUrl={player.customAvatarDataUrl}
                alt={labels.avatarAlt}
                size="lg"
              />
              <p className="round-board__player-main">
                {player.name}: {player.score}
              </p>
              <p className="round-board__player-meta">
                ({labels.keyLabel} {PLAYER_BUZZ_KEY_LABELS[player.buzzKey]})
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
