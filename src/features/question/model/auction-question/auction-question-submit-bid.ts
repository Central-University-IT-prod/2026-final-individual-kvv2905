import type { AuctionBid } from "./auction.helpers";
import { getNextAuctionTurnIndex } from "./auction.helpers";
import type { AuctionQuestionHandlersParams } from "../core";

type SubmitAuctionBidParams = Pick<
  AuctionQuestionHandlersParams,
  | "tr"
  | "players"
  | "selectedQuestion"
  | "auctionStage"
  | "auctionTurnPlayer"
  | "auctionTurnIndex"
  | "auctionHighestBid"
  | "auctionBidValue"
  | "emitSound"
  | "setAuctionStage"
  | "setAuctionTurnIndex"
  | "setAuctionHighestBid"
  | "setAuctionPassedPlayerIds"
  | "setAuctionBidValue"
  | "setAuctionBidError"
>;

function getAuctionBidError(params: {
  parsedBid: number;
  maxBid: number;
  baseCost: number;
  highestBid: AuctionBid | null;
  tr: AuctionQuestionHandlersParams["tr"];
}): string | null {
  const { parsedBid, maxBid, baseCost, highestBid, tr } = params;

  if (maxBid <= 0) {
    return tr(
      "У игрока нет очков для ставки. Используйте пас.",
      "This player has no points to bid. Use pass."
    );
  }

  if (parsedBid > maxBid) {
    return tr(
      `Ставка не может превышать счёт игрока (${maxBid}).`,
      `Bid cannot exceed the player score (${maxBid}).`
    );
  }

  if (highestBid?.isAllIn) {
    if (parsedBid !== maxBid || parsedBid <= highestBid.bid) {
      return tr(
        "После ва-банка перебить можно только своим ва-банком.",
        "After an all-in bid, only another all-in can overbid."
      );
    }

    return null;
  }

  const minBid = highestBid ? highestBid.bid + 1 : baseCost;

  if (parsedBid < minBid) {
    return tr(`Минимальная ставка: ${minBid}.`, `Minimum allowed bid: ${minBid}.`);
  }

  return null;
}

export function submitAuctionBid({
  tr,
  players,
  selectedQuestion,
  auctionStage,
  auctionTurnPlayer,
  auctionTurnIndex,
  auctionHighestBid,
  auctionBidValue,
  emitSound,
  setAuctionStage,
  setAuctionTurnIndex,
  setAuctionHighestBid,
  setAuctionPassedPlayerIds,
  setAuctionBidValue,
  setAuctionBidError
}: SubmitAuctionBidParams): void {
  if (!selectedQuestion || auctionStage !== "bidding" || !auctionTurnPlayer) {
    return;
  }

  const parsedBid = Number.parseInt(auctionBidValue, 10);

  if (Number.isNaN(parsedBid)) {
    setAuctionBidError(tr("Введите ставку числом.", "Enter a numeric bid."));
    return;
  }

  const maxBid = Math.max(auctionTurnPlayer.score, 0);
  const bidError = getAuctionBidError({
    parsedBid,
    maxBid,
    baseCost: selectedQuestion.question.cost,
    highestBid: auctionHighestBid,
    tr
  });

  if (bidError) {
    setAuctionBidError(bidError);
    return;
  }

  const nextHighestBid: AuctionBid = {
    playerId: auctionTurnPlayer.id,
    bid: parsedBid,
    isAllIn: parsedBid === maxBid
  };
  const nextTurnIndex = getNextAuctionTurnIndex(
    players,
    auctionTurnIndex,
    nextHighestBid.playerId,
    []
  );

  setAuctionHighestBid(nextHighestBid);
  setAuctionPassedPlayerIds([]);
  setAuctionBidValue("");
  setAuctionBidError(null);
  emitSound("bid");

  if (nextTurnIndex === null) {
    setAuctionStage("answer");
    return;
  }

  setAuctionTurnIndex(nextTurnIndex);
}
