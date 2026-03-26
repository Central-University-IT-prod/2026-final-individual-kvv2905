import { getNextAuctionTurnIndex, getPassedCountWithoutHighest } from "./auction.helpers";
import type { AuctionQuestionHandlersParams } from "../core";

type PassAuctionTurnParams = Pick<
  AuctionQuestionHandlersParams,
  | "tr"
  | "players"
  | "auctionStage"
  | "auctionTurnPlayer"
  | "auctionTurnIndex"
  | "auctionHighestBid"
  | "auctionPassedPlayerIds"
  | "emitSound"
  | "setAuctionStage"
  | "setAuctionTurnIndex"
  | "setAuctionPassedPlayerIds"
  | "setAuctionBidValue"
  | "setAuctionBidError"
>;

export function passAuctionTurn({
  tr,
  players,
  auctionStage,
  auctionTurnPlayer,
  auctionTurnIndex,
  auctionHighestBid,
  auctionPassedPlayerIds,
  emitSound,
  setAuctionStage,
  setAuctionTurnIndex,
  setAuctionPassedPlayerIds,
  setAuctionBidValue,
  setAuctionBidError
}: PassAuctionTurnParams): void {
  if (auctionStage !== "bidding" || !auctionTurnPlayer) {
    return;
  }

  const nextPassedPlayerIds = auctionPassedPlayerIds.includes(auctionTurnPlayer.id)
    ? auctionPassedPlayerIds
    : [...auctionPassedPlayerIds, auctionTurnPlayer.id];

  emitSound("pass");
  setAuctionPassedPlayerIds(nextPassedPlayerIds);

  if (
    auctionHighestBid &&
    getPassedCountWithoutHighest(nextPassedPlayerIds, auctionHighestBid.playerId) >=
      players.length - 1
  ) {
    setAuctionBidError(null);
    setAuctionStage("answer");
    return;
  }

  const nextTurnIndex = getNextAuctionTurnIndex(
    players,
    auctionTurnIndex,
    auctionHighestBid?.playerId ?? null,
    nextPassedPlayerIds
  );

  if (nextTurnIndex === null) {
    if (auctionHighestBid) {
      setAuctionBidError(null);
      setAuctionStage("answer");
      return;
    }

    setAuctionBidError(
      tr(
        "Все игроки сказали «пас». Вопрос закрыт без розыгрыша.",
        "All players passed. The question is closed without scoring."
      )
    );
    setAuctionStage("resolved");
    return;
  }

  setAuctionBidValue("");
  setAuctionBidError(null);
  setAuctionTurnIndex(nextTurnIndex);
}
