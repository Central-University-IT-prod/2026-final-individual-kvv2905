import { RoundBoardHeaderBadge, RoundBoardSummarySection } from "./round-board-summary-section";
import { RoundBoardPlayersSection } from "./round-board-players-section";
import { RoundBoardTable } from "./round-board-table";
import type { RoundBoardPageContentProps } from "./round-board.types";

export function RoundBoardPageContent({
  title,
  subtitle,
  headerBadgeText,
  playersAriaLabel,
  tableAriaLabel,
  costHeaderPrefix,
  players,
  chooserPlayerId,
  topics,
  playedQuestionIds,
  specialQuestionMap,
  isRoundFinished,
  isDevEnabled,
  labels,
  summary,
  onOpenQuestion
}: RoundBoardPageContentProps) {
  return (
    <main className="round-board">
      <header className="round-board__header">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <RoundBoardHeaderBadge text={headerBadgeText} isRoundFinished={isRoundFinished} />
      </header>

      <RoundBoardPlayersSection
        playersAriaLabel={playersAriaLabel}
        players={players}
        chooserPlayerId={chooserPlayerId}
        labels={labels}
      />

      <RoundBoardTable
        tableAriaLabel={tableAriaLabel}
        costHeaderPrefix={costHeaderPrefix}
        topicLabel={labels.topicLabel}
        topics={topics}
        playedQuestionIds={playedQuestionIds}
        specialQuestionMap={specialQuestionMap}
        isRoundFinished={isRoundFinished}
        isDevEnabled={isDevEnabled}
        onOpenQuestion={onOpenQuestion}
      />

      <RoundBoardSummarySection summary={summary} isRoundFinished={isRoundFinished} />
    </main>
  );
}
