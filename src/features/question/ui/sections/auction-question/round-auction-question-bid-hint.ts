import type { Player } from "../../../../../entities/player/model";
import type { TranslateFn } from "../../../model/core";

interface BidHintResult {
  canPlaceBid: boolean;
  hintText: string;
}

export function getAuctionBidHint(params: {
  tr: TranslateFn;
  auctionTurnPlayer: Player | null;
  auctionMinBidForTurn: number | null;
}): BidHintResult {
  const { tr, auctionTurnPlayer, auctionMinBidForTurn } = params;

  if (auctionMinBidForTurn === null) {
    return {
      canPlaceBid: false,
      hintText: tr(
        "Игрок не может перебить текущий ва-банк, доступен только пас.",
        "Player cannot overbid the current all-in, only pass is available."
      )
    };
  }

  if (auctionTurnPlayer && auctionTurnPlayer.score < auctionMinBidForTurn) {
    return {
      canPlaceBid: false,
      hintText: tr(
        "Минимальная ставка выше текущего счёта игрока, доступен только пас.",
        "Minimum bid is higher than the player score, only pass is available."
      )
    };
  }

  return {
    canPlaceBid: Boolean(auctionTurnPlayer),
    hintText: `${tr("Минимальная ставка", "Minimum bid")}: ${auctionMinBidForTurn}`
  };
}
