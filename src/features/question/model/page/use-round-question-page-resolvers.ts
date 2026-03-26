import type { RoundQuestionPageTemplateProps } from "../core";

export function resolveSpecialQuestionType(
  selectedQuestionId: string | null,
  specialQuestionMap: RoundQuestionPageTemplateProps["specialQuestionMap"]
) {
  return selectedQuestionId ? (specialQuestionMap[selectedQuestionId] ?? null) : null;
}

export function resolveCanCloseQuestion(params: {
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  catStage: string;
  hasCatQuestion: boolean;
  auctionStage: string;
  isQuestionResolved: boolean;
  remainingSeconds: number;
  activeResponderId: string | null;
}): boolean {
  const {
    isCatQuestion,
    isAuctionQuestion,
    catStage,
    hasCatQuestion,
    auctionStage,
    isQuestionResolved,
    remainingSeconds,
    activeResponderId
  } = params;

  if (isCatQuestion) {
    return catStage === "resolved" || !hasCatQuestion;
  }

  if (isAuctionQuestion) {
    return auctionStage === "resolved";
  }

  return isQuestionResolved || (remainingSeconds === 0 && activeResponderId === null);
}

export function resolveAuctionMinBidForTurn(params: {
  selectedQuestionCost: number | null;
  auctionTurnPlayerScore: number | null;
  auctionHighestBid: { bid: number; isAllIn: boolean } | null;
}): number | null {
  const { selectedQuestionCost, auctionTurnPlayerScore, auctionHighestBid } = params;

  if (selectedQuestionCost === null || auctionTurnPlayerScore === null) {
    return null;
  }

  if (auctionHighestBid?.isAllIn) {
    const allInValue = Math.max(auctionTurnPlayerScore, 0);
    return allInValue > auctionHighestBid.bid ? allInValue : null;
  }

  return auctionHighestBid ? auctionHighestBid.bid + 1 : selectedQuestionCost;
}

export function resolveNextChooserPlayerId(params: {
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  nextChooserPlayerId: string | undefined;
  catRecipientId: string | null;
  auctionHighestBidPlayerId: string | null;
  lastAnswerStatus: string;
  activeResponderId: string | null;
}): string | undefined {
  const {
    isCatQuestion,
    isAuctionQuestion,
    nextChooserPlayerId,
    catRecipientId,
    auctionHighestBidPlayerId,
    lastAnswerStatus,
    activeResponderId
  } = params;

  if (isCatQuestion) {
    return catRecipientId ?? undefined;
  }

  if (isAuctionQuestion) {
    return auctionHighestBidPlayerId ?? undefined;
  }

  if (nextChooserPlayerId) {
    return nextChooserPlayerId;
  }

  return lastAnswerStatus === "correct" ? (activeResponderId ?? undefined) : undefined;
}

export function resolveAvailableCatRecipients<T extends { id: string }>(
  players: T[],
  chooserPlayerId: string | null
) {
  const otherPlayers = players.filter((player) => player.id !== chooserPlayerId);
  return otherPlayers.length > 0 ? otherPlayers : players;
}

export function shouldEnableNormalAutoClose(params: {
  isDevEnabled: boolean;
  isProgressHydrated: boolean;
  isNormalQuestion: boolean;
  hasSelectedQuestion: boolean;
}): boolean {
  const { isDevEnabled, isProgressHydrated, isNormalQuestion, hasSelectedQuestion } = params;

  return !isDevEnabled && isProgressHydrated && isNormalQuestion && hasSelectedQuestion;
}

export function shouldEnableSpecialAutoClose(
  isDevEnabled: boolean,
  isProgressHydrated: boolean
): boolean {
  return !isDevEnabled && isProgressHydrated;
}
