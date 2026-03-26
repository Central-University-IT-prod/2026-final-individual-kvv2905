import { CatAnswerSection } from "./round-cat-question-answer-section";
import { CatStakeSection, CatTransferSection } from "./round-cat-question-flow-sections";
import type { CatStageSectionProps } from "./round-cat-question-section.types";

export function CatStageSection({
  tr,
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
}: CatStageSectionProps) {
  if (!catQuestion) {
    return null;
  }

  if (catStage === "transfer") {
    return (
      <CatTransferSection
        tr={tr}
        availableCatRecipients={availableCatRecipients}
        onSelectCatRecipient={onSelectCatRecipient}
      />
    );
  }

  if (catStage === "stake") {
    if (!catRecipient) {
      return null;
    }

    return (
      <CatStakeSection
        tr={tr}
        catRecipient={catRecipient}
        roundStakeHint={roundStakeHint}
        stakeOptions={stakeOptions}
        onSelectCatStake={onSelectCatStake}
      />
    );
  }

  if (!catRecipient) {
    return null;
  }

  return (
    <CatAnswerSection
      tr={tr}
      catQuestion={catQuestion}
      catRecipient={catRecipient}
      catStage={catStage}
      catStake={catStake}
      catAnswerValue={catAnswerValue}
      catAnswerError={catAnswerError}
      catAnswerStatus={catAnswerStatus}
      isDevEnabled={isDevEnabled}
      shouldRevealCatCorrectAnswer={shouldRevealCatCorrectAnswer}
      onCatAnswerValueChange={onCatAnswerValueChange}
      onSubmitCatAnswer={onSubmitCatAnswer}
    />
  );
}
