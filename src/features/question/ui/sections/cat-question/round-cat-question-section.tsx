import { CatIntroSection, CatMissingContentSection } from "./round-cat-question-flow-sections";
import { CatStageSection } from "./round-cat-question-stage-section";
import type { RoundCatQuestionSectionProps } from "./round-cat-question-section.types";

export function RoundCatQuestionSection({
  tr,
  chooserPlayer,
  catQuestion,
  catStage,
  availableCatRecipients,
  catRecipient,
  roundStakeHint,
  stakeOptions,
  catStake,
  catAnswerValue,
  catAnswerError,
  catAnswerStatus,
  isDevEnabled,
  shouldRevealCatCorrectAnswer,
  onSelectCatRecipient,
  onSelectCatStake,
  onCatAnswerValueChange,
  onSubmitCatAnswer
}: RoundCatQuestionSectionProps) {
  return (
    <>
      <CatIntroSection tr={tr} chooserPlayer={chooserPlayer} catQuestion={catQuestion} />
      {!catQuestion && <CatMissingContentSection tr={tr} />}
      <CatStageSection
        tr={tr}
        catQuestion={catQuestion}
        catStage={catStage}
        availableCatRecipients={availableCatRecipients}
        catRecipient={catRecipient}
        roundStakeHint={roundStakeHint}
        stakeOptions={stakeOptions}
        catStake={catStake}
        catAnswerValue={catAnswerValue}
        catAnswerError={catAnswerError}
        catAnswerStatus={catAnswerStatus}
        isDevEnabled={isDevEnabled}
        shouldRevealCatCorrectAnswer={shouldRevealCatCorrectAnswer}
        onSelectCatRecipient={onSelectCatRecipient}
        onSelectCatStake={onSelectCatStake}
        onCatAnswerValueChange={onCatAnswerValueChange}
        onSubmitCatAnswer={onSubmitCatAnswer}
      />
    </>
  );
}
