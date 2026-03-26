import type { SpecialQuestionMap } from "../../../entities/round/model";
import { RoundBoardQuestionCell } from "./round-board-question-cell";
import type { RoundBoardTopic } from "./round-board.types";

interface RoundBoardTableProps {
  tableAriaLabel: string;
  costHeaderPrefix: string;
  topicLabel: string;
  topics: RoundBoardTopic[];
  playedQuestionIds: string[];
  specialQuestionMap: SpecialQuestionMap;
  isRoundFinished: boolean;
  isDevEnabled: boolean;
  onOpenQuestion: (questionId: string) => void;
}

export function RoundBoardTable({
  tableAriaLabel,
  costHeaderPrefix,
  topicLabel,
  topics,
  playedQuestionIds,
  specialQuestionMap,
  isRoundFinished,
  isDevEnabled,
  onOpenQuestion
}: RoundBoardTableProps) {
  const costHeaders = topics[0]?.questions.map((question) => question.cost) ?? [];

  return (
    <section className="round-board__table-wrap" aria-label={tableAriaLabel}>
      <table className="round-board__table">
        <thead>
          <tr>
            <th className="round-board__topic-column" scope="col">
              {topicLabel}
            </th>
            {costHeaders.map((cost) => (
              <th key={`${costHeaderPrefix}-${cost}`} scope="col">
                {cost}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {topics.map((topic) => (
            <tr key={topic.id}>
              <th className="round-board__topic-cell" scope="row">
                {topic.title}
              </th>
              {topic.questions.map((question) => (
                <RoundBoardQuestionCell
                  key={question.id}
                  question={question}
                  isPlayed={playedQuestionIds.includes(question.id)}
                  isRoundFinished={isRoundFinished}
                  isDevEnabled={isDevEnabled}
                  specialType={specialQuestionMap[question.id]}
                  onOpenQuestion={onOpenQuestion}
                />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
