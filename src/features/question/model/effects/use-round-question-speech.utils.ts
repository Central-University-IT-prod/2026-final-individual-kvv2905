import type { UseRoundQuestionEffectsParams } from "./round-question-effects.types";

interface ResolveSpecialQuestionTextParams {
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  catQuestionText: string | null;
  catStage: UseRoundQuestionEffectsParams["catStage"];
  auctionStage: UseRoundQuestionEffectsParams["auctionStage"];
  auctionHighestBid: UseRoundQuestionEffectsParams["auctionHighestBid"];
  selectedQuestionText: string;
}

export function resolveSpecialQuestionText({
  isCatQuestion,
  isAuctionQuestion,
  catQuestionText,
  catStage,
  auctionStage,
  auctionHighestBid,
  selectedQuestionText
}: ResolveSpecialQuestionTextParams): string | null {
  if (isCatQuestion && catQuestionText && (catStage === "answer" || catStage === "resolved")) {
    return catQuestionText;
  }

  if (
    isAuctionQuestion &&
    auctionHighestBid &&
    (auctionStage === "answer" || auctionStage === "resolved")
  ) {
    return selectedQuestionText;
  }

  return null;
}
