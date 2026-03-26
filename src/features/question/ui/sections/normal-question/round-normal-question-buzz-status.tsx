import type { NormalBuzzSectionProps } from "./round-normal-question-section.types";

type NormalBuzzMessageProps = Omit<NormalBuzzSectionProps, "activeResponderId">;

function CorrectAnswerResolvedMessage({
  tr,
  isQuestionResolved,
  lastAnswerStatus
}: Pick<NormalBuzzMessageProps, "tr" | "isQuestionResolved" | "lastAnswerStatus">) {
  if (!isQuestionResolved || lastAnswerStatus !== "correct") {
    return null;
  }

  return (
    <p className="round-question__buzz-status round-question__buzz-status--success">
      {tr(
        "Правильный ответ получен, вопрос можно закрыть.",
        "Correct answer received, the question can be closed."
      )}
    </p>
  );
}

function AllPlayersFailedMessage({
  tr,
  players,
  failedResponderIds,
  isQuestionResolved
}: Pick<NormalBuzzMessageProps, "tr" | "players" | "failedResponderIds" | "isQuestionResolved">) {
  if (!isQuestionResolved || failedResponderIds.length < players.length) {
    return null;
  }

  return (
    <p className="round-question__buzz-status round-question__buzz-status--expired">
      {tr("Все игроки дали неверный ответ.", "All players answered incorrectly.")}
    </p>
  );
}

function ActiveResponderMessage({
  tr,
  activeResponder
}: Pick<NormalBuzzMessageProps, "tr" | "activeResponder">) {
  if (!activeResponder) {
    return null;
  }

  return (
    <p className="round-question__buzz-status">
      {tr("Отвечает", "Answering")}: <strong>{activeResponder.name}</strong>
    </p>
  );
}

function WaitingForBuzzMessage({
  tr,
  activeResponder,
  remainingSeconds,
  isQuestionResolved
}: Pick<
  NormalBuzzMessageProps,
  "tr" | "activeResponder" | "remainingSeconds" | "isQuestionResolved"
>) {
  if (activeResponder || remainingSeconds <= 0 || isQuestionResolved) {
    return null;
  }

  return (
    <p className="round-question__buzz-status">
      {tr("Ожидание нажатия клавиши игрока.", "Waiting for a player key press.")}
    </p>
  );
}

function IncorrectContinuationMessage({
  tr,
  isQuestionResolved,
  lastAnswerStatus,
  remainingSeconds
}: Pick<
  NormalBuzzMessageProps,
  "tr" | "isQuestionResolved" | "lastAnswerStatus" | "remainingSeconds"
>) {
  if (isQuestionResolved || lastAnswerStatus !== "incorrect" || remainingSeconds <= 0) {
    return null;
  }

  return (
    <p className="round-question__buzz-status">
      {tr(
        "Неверно. Теперь отвечают только оставшиеся игроки.",
        "Incorrect. Only remaining players can answer now."
      )}
    </p>
  );
}

function TimeoutWithoutResponderMessage({
  tr,
  activeResponder,
  remainingSeconds,
  isQuestionResolved
}: Pick<
  NormalBuzzMessageProps,
  "tr" | "activeResponder" | "remainingSeconds" | "isQuestionResolved"
>) {
  if (activeResponder || remainingSeconds !== 0 || isQuestionResolved) {
    return null;
  }

  return (
    <p className="round-question__buzz-status round-question__buzz-status--expired">
      {tr(
        "Никто не успел нажать клавишу до конца таймера.",
        "Nobody pressed a key before the timer ended."
      )}
    </p>
  );
}

export function NormalBuzzStatus(props: NormalBuzzMessageProps) {
  return (
    <>
      <CorrectAnswerResolvedMessage {...props} />
      <AllPlayersFailedMessage {...props} />
      <ActiveResponderMessage {...props} />
      <WaitingForBuzzMessage {...props} />
      <IncorrectContinuationMessage {...props} />
      <TimeoutWithoutResponderMessage {...props} />
    </>
  );
}
