export interface RevealFlagsParams {
  isNormalQuestion: boolean;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  isQuestionResolved: boolean;
  lastAnswerStatus: string;
  failedResponderCount: number;
  playersCount: number;
  remainingSeconds: number;
  activeResponderId: string | null;
  catStage: string;
  catAnswerStatus: string;
  hasCatQuestion: boolean;
  auctionStage: string;
  auctionAnswerStatus: string;
  hasAuctionBid: boolean;
}

function shouldRevealNormalCorrectAnswer(
  params: Pick<
    RevealFlagsParams,
    | "isNormalQuestion"
    | "isQuestionResolved"
    | "lastAnswerStatus"
    | "failedResponderCount"
    | "playersCount"
    | "remainingSeconds"
    | "activeResponderId"
  >
): boolean {
  const {
    isNormalQuestion,
    isQuestionResolved,
    lastAnswerStatus,
    failedResponderCount,
    playersCount,
    remainingSeconds,
    activeResponderId
  } = params;
  const isAllPlayersFailed =
    isQuestionResolved && lastAnswerStatus !== "correct" && failedResponderCount >= playersCount;
  const isTimeoutWithoutResponder =
    isNormalQuestion && remainingSeconds === 0 && activeResponderId === null && !isQuestionResolved;

  return isNormalQuestion && (isAllPlayersFailed || isTimeoutWithoutResponder);
}

function shouldRevealCatCorrectAnswer(
  params: Pick<
    RevealFlagsParams,
    "isCatQuestion" | "catStage" | "catAnswerStatus" | "hasCatQuestion"
  >
): boolean {
  const { isCatQuestion, catStage, catAnswerStatus, hasCatQuestion } = params;
  return (
    isCatQuestion && catStage === "resolved" && catAnswerStatus === "incorrect" && hasCatQuestion
  );
}

function shouldRevealAuctionCorrectAnswer(
  params: Pick<
    RevealFlagsParams,
    "isAuctionQuestion" | "auctionStage" | "auctionAnswerStatus" | "hasAuctionBid"
  >
): boolean {
  const { isAuctionQuestion, auctionStage, auctionAnswerStatus, hasAuctionBid } = params;
  return (
    isAuctionQuestion &&
    auctionStage === "resolved" &&
    auctionAnswerStatus === "incorrect" &&
    hasAuctionBid
  );
}

export function resolveRevealFlags(params: RevealFlagsParams) {
  return {
    shouldRevealCorrectAnswer: shouldRevealNormalCorrectAnswer(params),
    shouldRevealCatCorrectAnswer: shouldRevealCatCorrectAnswer(params),
    shouldRevealAuctionCorrectAnswer: shouldRevealAuctionCorrectAnswer(params)
  };
}
