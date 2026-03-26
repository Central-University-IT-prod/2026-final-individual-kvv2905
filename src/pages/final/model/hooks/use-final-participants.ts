import { useMemo } from "react";
import type { Player } from "../../../../entities/player/model";

interface UseFinalParticipantsParams {
  participantIds: string[];
  players: Player[];
  currentBetIndex: number;
  currentAnswerIndex: number;
}

export function useFinalParticipants({
  participantIds,
  players,
  currentBetIndex,
  currentAnswerIndex
}: UseFinalParticipantsParams) {
  const participants = useMemo(
    () =>
      participantIds
        .map((id) => players.find((player) => player.id === id) ?? null)
        .filter((player): player is NonNullable<typeof player> => player !== null),
    [participantIds, players]
  );

  return {
    participants,
    currentBetPlayer: participants[currentBetIndex] ?? null,
    currentAnswerPlayer: participants[currentAnswerIndex] ?? null
  };
}
