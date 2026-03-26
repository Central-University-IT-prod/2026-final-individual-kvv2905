import type { FormEvent } from "react";
import { passAuctionTurn } from "./auction-question-pass-turn";
import { submitAuctionBid } from "./auction-question-submit-bid";
import type { AuctionQuestionHandlersParams } from "../core";

interface AuctionBiddingHandlers {
  onSubmitAuctionBid: (event: FormEvent<HTMLFormElement>) => void;
  onPassAuctionTurn: () => void;
}

export function createAuctionBiddingHandlers({
  tr,
  players,
  selectedQuestion,
  auctionStage,
  auctionTurnPlayer,
  auctionTurnIndex,
  auctionHighestBid,
  auctionPassedPlayerIds,
  auctionBidValue,
  emitSound,
  setAuctionStage,
  setAuctionTurnIndex,
  setAuctionHighestBid,
  setAuctionPassedPlayerIds,
  setAuctionBidValue,
  setAuctionBidError
}: Pick<
  AuctionQuestionHandlersParams,
  | "tr"
  | "players"
  | "selectedQuestion"
  | "auctionStage"
  | "auctionTurnPlayer"
  | "auctionTurnIndex"
  | "auctionHighestBid"
  | "auctionPassedPlayerIds"
  | "auctionBidValue"
  | "emitSound"
  | "setAuctionStage"
  | "setAuctionTurnIndex"
  | "setAuctionHighestBid"
  | "setAuctionPassedPlayerIds"
  | "setAuctionBidValue"
  | "setAuctionBidError"
>): AuctionBiddingHandlers {
  function onSubmitAuctionBid(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    submitAuctionBid({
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
    });
  }

  function onPassAuctionTurn(): void {
    passAuctionTurn({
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
    });
  }

  return {
    onSubmitAuctionBid,
    onPassAuctionTurn
  };
}
