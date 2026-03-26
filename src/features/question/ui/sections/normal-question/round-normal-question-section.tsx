import { NormalAnswerSection } from "./round-normal-question-answer-section";
import { NormalBuzzSection } from "./round-normal-question-buzz-section";
import { NormalQuestionCard, NormalTimer } from "./round-normal-question-meta";
import type { RoundNormalQuestionSectionProps } from "./round-normal-question-section.types";

export function RoundNormalQuestionSection({
  tr,
  players,
  selectedQuestion,
  timerSeconds,
  remainingSeconds,
  activeResponderId,
  failedResponderIds,
  activeResponder,
  isQuestionResolved,
  isDevEnabled,
  answerValue,
  answerError,
  lastAnswerStatus,
  shouldRevealCorrectAnswer,
  onAnswerValueChange,
  onSubmitAnswer
}: RoundNormalQuestionSectionProps) {
  return (
    <>
      <NormalTimer remainingSeconds={remainingSeconds} totalSeconds={timerSeconds} />
      <NormalBuzzSection
        tr={tr}
        players={players}
        activeResponderId={activeResponderId}
        failedResponderIds={failedResponderIds}
        activeResponder={activeResponder}
        isQuestionResolved={isQuestionResolved}
        lastAnswerStatus={lastAnswerStatus}
        remainingSeconds={remainingSeconds}
      />
      <NormalQuestionCard
        tr={tr}
        questionText={selectedQuestion.question.text}
        remainingSeconds={remainingSeconds}
      />
      <NormalAnswerSection
        tr={tr}
        selectedQuestion={selectedQuestion}
        activeResponder={activeResponder}
        isQuestionResolved={isQuestionResolved}
        isDevEnabled={isDevEnabled}
        answerValue={answerValue}
        answerError={answerError}
        lastAnswerStatus={lastAnswerStatus}
        shouldRevealCorrectAnswer={shouldRevealCorrectAnswer}
        onAnswerValueChange={onAnswerValueChange}
        onSubmitAnswer={onSubmitAnswer}
      />
    </>
  );
}
