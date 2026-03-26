import type { RoundQuestionPageTemplateProps } from "../model/core";
import { useRoundQuestionPage } from "../model/page";
import { RoundAuctionQuestionSection } from "./sections/auction-question/round-auction-question-section";
import { RoundCatQuestionSection } from "./sections/cat-question/round-cat-question-section";
import { RoundNormalQuestionSection } from "./sections/normal-question/round-normal-question-section";
import { RoundQuestionActions } from "./sections/round-question-actions";
import { RoundQuestionEmptyState } from "./sections/round-question-empty-state";
import { RoundQuestionHeader } from "./sections/round-question-header";

export function RoundQuestionPageTemplate(props: RoundQuestionPageTemplateProps) {
  const state = useRoundQuestionPage(props);

  if (!state.selectedQuestion) {
    return (
      <RoundQuestionEmptyState
        tr={state.tr}
        boardPath={props.boardPath}
        noQuestionMessage={props.noQuestionMessage}
      />
    );
  }

  const title =
    state.isCatQuestion && state.catQuestion
      ? state.catQuestion.topic
      : state.selectedQuestion.topic.title;

  return (
    <main className="round-question">
      <RoundQuestionHeader
        tr={state.tr}
        title={title}
        cost={state.selectedQuestion.question.cost}
        isCatQuestion={state.isCatQuestion}
        isAuctionQuestion={state.isAuctionQuestion}
      />

      {state.isNormalQuestion && (
        <RoundNormalQuestionSection
          tr={state.tr}
          players={state.players}
          selectedQuestion={state.selectedQuestion}
          timerSeconds={state.timerSeconds}
          remainingSeconds={state.remainingSeconds}
          activeResponderId={state.activeResponderId}
          failedResponderIds={state.failedResponderIds}
          activeResponder={state.activeResponder}
          isQuestionResolved={state.isQuestionResolved}
          isDevEnabled={state.isDevEnabled}
          answerValue={state.answerValue}
          answerError={state.answerError}
          lastAnswerStatus={state.lastAnswerStatus}
          shouldRevealCorrectAnswer={state.shouldRevealCorrectAnswer}
          onAnswerValueChange={state.onAnswerValueChange}
          onSubmitAnswer={state.onSubmitAnswer}
        />
      )}

      {state.isCatQuestion && (
        <RoundCatQuestionSection
          tr={state.tr}
          chooserPlayer={state.chooserPlayer}
          catQuestion={state.catQuestion}
          catStage={state.catStage}
          availableCatRecipients={state.availableCatRecipients}
          catRecipient={state.catRecipient}
          roundStakeHint={props.roundStakeHint}
          stakeOptions={props.stakeOptions}
          catStake={state.catStake}
          catAnswerValue={state.catAnswerValue}
          catAnswerError={state.catAnswerError}
          catAnswerStatus={state.catAnswerStatus}
          isDevEnabled={state.isDevEnabled}
          shouldRevealCatCorrectAnswer={state.shouldRevealCatCorrectAnswer}
          onSelectCatRecipient={state.onSelectCatRecipient}
          onSelectCatStake={state.onSelectCatStake}
          onCatAnswerValueChange={state.onCatAnswerValueChange}
          onSubmitCatAnswer={state.onSubmitCatAnswer}
        />
      )}

      {state.isAuctionQuestion && (
        <RoundAuctionQuestionSection
          tr={state.tr}
          selectedQuestion={state.selectedQuestion}
          auctionStage={state.auctionStage}
          auctionHighestBid={state.auctionHighestBid}
          auctionTurnPlayer={state.auctionTurnPlayer}
          auctionResponder={state.auctionResponder}
          auctionMinBidForTurn={state.auctionMinBidForTurn}
          auctionBidValue={state.auctionBidValue}
          auctionBidError={state.auctionBidError}
          auctionAnswerValue={state.auctionAnswerValue}
          auctionAnswerError={state.auctionAnswerError}
          auctionAnswerStatus={state.auctionAnswerStatus}
          isDevEnabled={state.isDevEnabled}
          shouldRevealAuctionCorrectAnswer={state.shouldRevealAuctionCorrectAnswer}
          onAuctionBidValueChange={state.onAuctionBidValueChange}
          onSubmitAuctionBid={state.onSubmitAuctionBid}
          onPassAuctionTurn={state.onPassAuctionTurn}
          onAuctionAnswerValueChange={state.onAuctionAnswerValueChange}
          onSubmitAuctionAnswer={state.onSubmitAuctionAnswer}
        />
      )}

      <RoundQuestionActions
        tr={state.tr}
        isNormalQuestion={state.isNormalQuestion}
        isDevEnabled={state.isDevEnabled}
        activeResponderId={state.activeResponderId}
        isQuestionResolved={state.isQuestionResolved}
        canCloseQuestion={state.canCloseQuestion}
        onFinishQuestion={state.onFinishQuestion}
        onResetResponder={state.onResetResponder}
        onCancelQuestion={state.onCancelQuestion}
      />
    </main>
  );
}
