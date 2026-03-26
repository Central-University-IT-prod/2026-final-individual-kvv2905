import { PLAYER_BUZZ_KEY_LABELS } from "../../../../../entities/player/model";
import { PlayerAvatar } from "../../../../../entities/player/ui";
import { NormalBuzzStatus } from "./round-normal-question-buzz-status";
import type { NormalBuzzSectionProps } from "./round-normal-question-section.types";

export function NormalBuzzSection({
  tr,
  players,
  activeResponderId,
  failedResponderIds,
  activeResponder,
  isQuestionResolved,
  lastAnswerStatus,
  remainingSeconds
}: NormalBuzzSectionProps) {
  return (
    <section className="round-question__buzz" aria-live="polite">
      <h2>{tr("Захват права ответа", "Buzz-in")}</h2>
      <ul className="round-question__buzz-list">
        {players.map((player) => {
          const isActive = player.id === activeResponderId;
          const isUnavailable = failedResponderIds.includes(player.id);

          return (
            <li
              className={`round-question__buzz-item ${isActive ? "round-question__buzz-item--active" : ""} ${isUnavailable ? "round-question__buzz-item--unavailable" : ""}`}
              key={player.id}
            >
              <PlayerAvatar
                avatarId={player.avatarId}
                customAvatarDataUrl={player.customAvatarDataUrl}
                alt={tr("Аватар игрока", "Player avatar")}
                size="sm"
              />{" "}
              {player.name}: {PLAYER_BUZZ_KEY_LABELS[player.buzzKey]}
              {isUnavailable ? tr(" (ошибся)", " (wrong)") : ""}
            </li>
          );
        })}
      </ul>
      <NormalBuzzStatus
        tr={tr}
        players={players}
        activeResponder={activeResponder}
        isQuestionResolved={isQuestionResolved}
        lastAnswerStatus={lastAnswerStatus}
        failedResponderIds={failedResponderIds}
        remainingSeconds={remainingSeconds}
      />
    </section>
  );
}
