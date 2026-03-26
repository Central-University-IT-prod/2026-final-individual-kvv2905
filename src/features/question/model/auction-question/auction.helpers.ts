import type { Player } from "../../../../entities/player/model";

export interface AuctionBid {
  playerId: string;
  bid: number;
  isAllIn: boolean;
}

export function getNextAuctionTurnIndex(
  players: Player[],
  currentIndex: number,
  highestBidPlayerId: string | null,
  passedPlayerIds: string[]
): number | null {
  if (players.length === 0) {
    return null;
  }

  for (let offset = 1; offset <= players.length; offset += 1) {
    const nextIndex = (currentIndex + offset) % players.length;
    const nextPlayer = players[nextIndex];

    if (!nextPlayer) {
      continue;
    }

    if (highestBidPlayerId && nextPlayer.id === highestBidPlayerId) {
      continue;
    }

    if (passedPlayerIds.includes(nextPlayer.id)) {
      continue;
    }

    return nextIndex;
  }

  return null;
}

export function getPassedCountWithoutHighest(
  passedPlayerIds: string[],
  highestBidPlayerId: string | null
): number {
  if (!highestBidPlayerId) {
    return passedPlayerIds.length;
  }

  return passedPlayerIds.filter((playerId) => playerId !== highestBidPlayerId).length;
}
