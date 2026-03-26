import { Link } from "react-router-dom";
import type { RoundBoardSummary } from "./round-board.types";

interface RoundBoardHeaderBadgeProps {
  text: string | undefined;
  isRoundFinished: boolean;
}

export function RoundBoardHeaderBadge({ text, isRoundFinished }: RoundBoardHeaderBadgeProps) {
  if (!text || !isRoundFinished) {
    return null;
  }

  return <p className="round-board__finished-badge">{text}</p>;
}

interface RoundBoardSummarySectionProps {
  summary: RoundBoardSummary | undefined;
  isRoundFinished: boolean;
}

export function RoundBoardSummarySection({
  summary,
  isRoundFinished
}: RoundBoardSummarySectionProps) {
  if (!summary || !isRoundFinished) {
    return null;
  }

  return (
    <section className="round-board__summary-link">
      <h2>{summary.title}</h2>
      <p>{summary.description}</p>
      <Link className="round-board__summary-button" to={summary.linkTo}>
        {summary.linkLabel}
      </Link>
    </section>
  );
}
