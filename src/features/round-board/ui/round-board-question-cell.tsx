import type { SpecialQuestionType } from "../../../entities/round/model";
import type { RoundBoardQuestion } from "./round-board.types";

interface RoundBoardQuestionCellProps {
  question: RoundBoardQuestion;
  isPlayed: boolean;
  isRoundFinished: boolean;
  isDevEnabled: boolean;
  specialType: SpecialQuestionType | undefined;
  onOpenQuestion: (questionId: string) => void;
}

function getCellClassName(
  isDevSpecialCell: boolean,
  specialType: SpecialQuestionType | undefined
): string {
  const classNames = ["round-board__cell"];

  if (!isDevSpecialCell) {
    return classNames.join(" ");
  }

  classNames.push("round-board__cell--dev-special");
  classNames.push(
    specialType === "cat" ? "round-board__cell--dev-cat" : "round-board__cell--dev-auction"
  );

  return classNames.join(" ");
}

export function RoundBoardQuestionCell({
  question,
  isPlayed,
  isRoundFinished,
  isDevEnabled,
  specialType,
  onOpenQuestion
}: RoundBoardQuestionCellProps) {
  const isDevSpecialCell = isDevEnabled && !isPlayed && Boolean(specialType);

  if (isPlayed) {
    return (
      <td>
        <span className="round-board__played-cell" aria-hidden="true" />
      </td>
    );
  }

  return (
    <td>
      <button
        type="button"
        className={getCellClassName(isDevSpecialCell, specialType)}
        disabled={isRoundFinished}
        onClick={() => onOpenQuestion(question.id)}
      >
        {question.cost}
        {isDevSpecialCell && (
          <span className="round-board__dev-marker" aria-hidden="true">
            {specialType === "cat" ? "C" : "A"}
          </span>
        )}
      </button>
    </td>
  );
}
