import type { CSSProperties } from "react";
import { formatTime } from "../../../lib/format-time";
import type { TranslateFn } from "../../../model/core";

interface NormalTimerProps {
  remainingSeconds: number;
  totalSeconds: number;
}

export function NormalTimer({ remainingSeconds, totalSeconds }: NormalTimerProps) {
  const timerProgress =
    totalSeconds > 0 ? Math.max(0, Math.min(remainingSeconds / totalSeconds, 1)) : 0;
  const timerStyle = { "--timer-progress": timerProgress } as CSSProperties;

  return (
    <div
      className={`round-question__timer ${remainingSeconds === 0 ? "round-question__timer--expired" : ""}`}
      style={timerStyle}
      aria-live="polite"
    >
      {formatTime(remainingSeconds)}
    </div>
  );
}

interface NormalQuestionCardProps {
  tr: TranslateFn;
  questionText: string;
  remainingSeconds: number;
}

export function NormalQuestionCard({
  tr,
  questionText,
  remainingSeconds
}: NormalQuestionCardProps) {
  return (
    <section className="round-question__card">
      <h2>{tr("Вопрос", "Question")}</h2>
      <p>{questionText}</p>
      {remainingSeconds === 0 && (
        <p className="round-question__timeout">{tr("Время вышло.", "Time is up.")}</p>
      )}
    </section>
  );
}
