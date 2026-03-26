interface DevSpecialMapSectionProps {
  roundOneSpecialMap: Record<string, string>;
  roundTwoSpecialMap: Record<string, string>;
  tr: (ru: string, en: string) => string;
}

function renderSpecialMapEntries(
  roundLabel: string,
  specialMap: Record<string, string>,
  tr: (ru: string, en: string) => string
) {
  const entries = Object.entries(specialMap);

  if (entries.length === 0) {
    return (
      <p className="dev-page__hint">
        {roundLabel}:{" "}
        {tr("спецвопросы ещё не сгенерированы.", "special questions are not generated yet.")}
      </p>
    );
  }

  return (
    <section className="dev-page__grid" aria-label={roundLabel}>
      {entries.map(([questionId, specialType]) => (
        <div className="dev-page__row" key={`${roundLabel}-${questionId}`}>
          <code>{questionId}</code>
          <span
            className={`dev-page__tag ${specialType === "cat" ? "dev-page__tag--cat" : "dev-page__tag--auction"}`}
          >
            {specialType === "cat" ? tr("Кот", "Cat") : tr("Аукцион", "Auction")}
          </span>
        </div>
      ))}
    </section>
  );
}

export function DevSpecialMapSection({
  roundOneSpecialMap,
  roundTwoSpecialMap,
  tr
}: DevSpecialMapSectionProps) {
  return (
    <section
      className="dev-page__card"
      aria-label={tr("Скрытые спецвопросы", "Hidden special questions")}
    >
      <h2>{tr("Спецвопросы на табло", "Special questions on the board")}</h2>
      {renderSpecialMapEntries(tr("Раунд 1", "Round 1"), roundOneSpecialMap, tr)}
      {renderSpecialMapEntries(tr("Раунд 2", "Round 2"), roundTwoSpecialMap, tr)}
    </section>
  );
}
