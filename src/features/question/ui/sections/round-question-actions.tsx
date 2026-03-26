import type { TranslateFn } from "../../model/core";

interface RoundQuestionActionsProps {
  tr: TranslateFn;
  isNormalQuestion: boolean;
  isDevEnabled: boolean;
  activeResponderId: string | null;
  isQuestionResolved: boolean;
  canCloseQuestion: boolean;
  onFinishQuestion: () => void;
  onResetResponder: () => void;
  onCancelQuestion: () => void;
}

export function RoundQuestionActions({
  tr,
  isNormalQuestion,
  isDevEnabled,
  activeResponderId,
  isQuestionResolved,
  canCloseQuestion,
  onFinishQuestion,
  onResetResponder,
  onCancelQuestion
}: RoundQuestionActionsProps) {
  if (isNormalQuestion && !isDevEnabled) {
    return null;
  }

  return (
    <div className="round-question__actions">
      <button
        className="round-question__button round-question__button--primary"
        type="button"
        onClick={onFinishQuestion}
        disabled={!isDevEnabled && !canCloseQuestion}
      >
        {tr("Закрыть вопрос как сыгранный", "Close question as played")}
      </button>
      {isNormalQuestion && activeResponderId && !isQuestionResolved && (
        <button className="round-question__button" type="button" onClick={onResetResponder}>
          {tr("Сбросить право ответа", "Reset buzz state")}
        </button>
      )}
      {isDevEnabled && (
        <button className="round-question__button" type="button" onClick={onCancelQuestion}>
          {tr("Отменить и вернуться", "Cancel and go back")}
        </button>
      )}
    </div>
  );
}
