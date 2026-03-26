import { AuctionAnswerSection } from "./round-auction-question-answer-section";
import {
  AuctionBiddingSection,
  AuctionIntroSection,
  AuctionNoBidSection
} from "./round-auction-question-flow-sections";
import type { RoundAuctionQuestionSectionProps } from "./round-auction-question-section.types";

export function RoundAuctionQuestionSection({
  tr,
  selectedQuestion,
  auctionStage,
  auctionHighestBid,
  auctionTurnPlayer,
  auctionResponder,
  auctionMinBidForTurn,
  auctionBidValue,
  auctionBidError,
  auctionAnswerValue,
  auctionAnswerError,
  auctionAnswerStatus,
  isDevEnabled,
  shouldRevealAuctionCorrectAnswer,
  onAuctionBidValueChange,
  onSubmitAuctionBid,
  onPassAuctionTurn,
  onAuctionAnswerValueChange,
  onSubmitAuctionAnswer
}: RoundAuctionQuestionSectionProps) {
  const shouldShowBiddingSection = auctionStage === "bidding";
  const shouldShowAnswerSection = Boolean(
    auctionHighestBid && (auctionStage === "answer" || auctionStage === "resolved")
  );
  const shouldShowNoBidSection = auctionStage === "resolved" && !auctionHighestBid;

  return (
    <>
      <AuctionIntroSection
        tr={tr}
        selectedQuestion={selectedQuestion}
        auctionHighestBid={auctionHighestBid}
      />

      {shouldShowBiddingSection && (
        <AuctionBiddingSection
          tr={tr}
          auctionTurnPlayer={auctionTurnPlayer}
          auctionMinBidForTurn={auctionMinBidForTurn}
          auctionBidValue={auctionBidValue}
          auctionBidError={auctionBidError}
          onAuctionBidValueChange={onAuctionBidValueChange}
          onSubmitAuctionBid={onSubmitAuctionBid}
          onPassAuctionTurn={onPassAuctionTurn}
        />
      )}

      {shouldShowAnswerSection && auctionHighestBid && (
        <AuctionAnswerSection
          tr={tr}
          selectedQuestion={selectedQuestion}
          auctionStage={auctionStage}
          auctionHighestBid={auctionHighestBid}
          auctionResponder={auctionResponder}
          auctionAnswerValue={auctionAnswerValue}
          auctionAnswerError={auctionAnswerError}
          auctionAnswerStatus={auctionAnswerStatus}
          isDevEnabled={isDevEnabled}
          shouldRevealAuctionCorrectAnswer={shouldRevealAuctionCorrectAnswer}
          onAuctionAnswerValueChange={onAuctionAnswerValueChange}
          onSubmitAuctionAnswer={onSubmitAuctionAnswer}
        />
      )}

      {shouldShowNoBidSection && <AuctionNoBidSection tr={tr} />}
    </>
  );
}
