interface QuickControlQuestion {
  id: string;
  cost: number;
}

interface QuickControlTopic {
  id: string;
  title: string;
  questions: QuickControlQuestion[];
}

interface DevQuickControlsSectionProps {
  roundOneTopics: QuickControlTopic[];
  roundTwoTopics: QuickControlTopic[];
  roundOnePlayedQuestionIds: string[];
  roundTwoPlayedQuestionIds: string[];
  onSetRoundOneQuestionPlayed: (questionId: string, played: boolean) => void;
  onSetRoundTwoQuestionPlayed: (questionId: string, played: boolean) => void;
  tr: (ru: string, en: string) => string;
}

function renderQuickQuestionControls(params: {
  roundLabel: string;
  topics: QuickControlTopic[];
  playedQuestionIds: string[];
  onSetPlayed: (questionId: string, played: boolean) => void;
  tr: (ru: string, en: string) => string;
}) {
  const { roundLabel, topics, playedQuestionIds, onSetPlayed, tr } = params;

  return (
    <section className="dev-page__grid" aria-label={`${roundLabel} quick controls`}>
      {topics.flatMap((topic) =>
        topic.questions.map((question) => {
          const isPlayed = playedQuestionIds.includes(question.id);

          return (
            <div className="dev-page__row" key={`${roundLabel}-${question.id}`}>
              <code>{question.id}</code>
              <span>
                {topic.title} / {question.cost}
              </span>
              <button
                className="dev-page__button"
                type="button"
                onClick={() => onSetPlayed(question.id, !isPlayed)}
              >
                {isPlayed
                  ? tr("Отметить как несыгранный", "Mark unplayed")
                  : tr("Отметить как сыгранный", "Mark played")}
              </button>
            </div>
          );
        })
      )}
    </section>
  );
}

export function DevQuickControlsSection({
  roundOneTopics,
  roundTwoTopics,
  roundOnePlayedQuestionIds,
  roundTwoPlayedQuestionIds,
  onSetRoundOneQuestionPlayed,
  onSetRoundTwoQuestionPlayed,
  tr
}: DevQuickControlsSectionProps) {
  return (
    <section
      className="dev-page__card"
      aria-label={tr("Быстрое завершение вопросов", "Quick question completion controls")}
    >
      <h2>{tr("Быстрое завершение вопросов", "Quick question completion")}</h2>
      <h3>{tr("Раунд 1", "Round 1")}</h3>
      {renderQuickQuestionControls({
        roundLabel: tr("Раунд 1", "Round 1"),
        topics: roundOneTopics,
        playedQuestionIds: roundOnePlayedQuestionIds,
        onSetPlayed: onSetRoundOneQuestionPlayed,
        tr
      })}
      <h3>{tr("Раунд 2", "Round 2")}</h3>
      {renderQuickQuestionControls({
        roundLabel: tr("Раунд 2", "Round 2"),
        topics: roundTwoTopics,
        playedQuestionIds: roundTwoPlayedQuestionIds,
        onSetPlayed: onSetRoundTwoQuestionPlayed,
        tr
      })}
    </section>
  );
}
