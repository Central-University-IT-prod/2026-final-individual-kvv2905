import { Link } from "react-router-dom";
import type { LocalizedText } from "../../model/core";
import type { TranslateFn } from "../../model/core";

interface RoundQuestionEmptyStateProps {
  tr: TranslateFn;
  boardPath: string;
  noQuestionMessage: LocalizedText;
}

export function RoundQuestionEmptyState({
  tr,
  boardPath,
  noQuestionMessage
}: RoundQuestionEmptyStateProps) {
  return (
    <main className="round-question">
      <h1>{tr("Вопрос не выбран", "No question selected")}</h1>
      <p>{tr(noQuestionMessage.ru, noQuestionMessage.en)}</p>
      <p>
        <Link to={boardPath}>{tr("Вернуться к табло", "Back to board")}</Link>
      </p>
    </main>
  );
}
