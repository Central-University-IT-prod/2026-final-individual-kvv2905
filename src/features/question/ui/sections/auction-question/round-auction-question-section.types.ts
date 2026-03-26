import type { FormEvent } from "react";
import type { Player } from "../../../../../entities/player/model";
import type { TranslateFn } from "../../../model/core";
import type { AuctionBid } from "../../../model/auction-question";
import type { AnswerStatus, AuctionStage, RoundQuestionLookup } from "../../../model/core";

export interface RoundAuctionQuestionSectionProps {
  tr: TranslateFn;
  selectedQuestion: RoundQuestionLookup;
  auctionStage: AuctionStage;
  auctionHighestBid: AuctionBid | null;
  auctionTurnPlayer: Player | null;
  auctionResponder: Player | null;
  auctionMinBidForTurn: number | null;
  auctionBidValue: string;
  auctionBidError: string | null;
  auctionAnswerValue: string;
  auctionAnswerError: string | null;
  auctionAnswerStatus: AnswerStatus;
  isDevEnabled: boolean;
  shouldRevealAuctionCorrectAnswer: boolean;
  onAuctionBidValueChange: (value: string) => void;
  onSubmitAuctionBid: (event: FormEvent<HTMLFormElement>) => void;
  onPassAuctionTurn: () => void;
  onAuctionAnswerValueChange: (value: string) => void;
  onSubmitAuctionAnswer: (event: FormEvent<HTMLFormElement>) => void;
}
