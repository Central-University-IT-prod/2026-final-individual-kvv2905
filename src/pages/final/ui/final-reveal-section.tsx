import { PlayerAvatar } from "../../../entities/player/ui";
import type { Player } from "../../../entities/player/model";

interface FinalRevealResult {
  player: Player;
  bet: number;
  answer: string;
  scoreDelta: number;
}

interface FinalRevealSectionProps {
  tr: (ru: string, en: string) => string;
  theme: string;
  correctAnswer: string;
  results: FinalRevealResult[];
  onApplyFinalResults: () => void;
}

export function FinalRevealSection({
  tr,
  theme,
  correctAnswer,
  results,
  onApplyFinalResults
}: FinalRevealSectionProps) {
  return (
    <section className="final-round__card">
      <h2>{tr("Раскрытие финала", "Final reveal")}</h2>
      <p>
        {tr("Тема", "Theme")}: <strong>{theme}</strong>
      </p>
      <p>
        {tr("Правильный ответ", "Correct answer")}: <strong>{correctAnswer}</strong>
      </p>

      <table className="final-round__results-table">
        <thead>
          <tr>
            <th>{tr("Игрок", "Player")}</th>
            <th>{tr("Ставка", "Bet")}</th>
            <th>{tr("Ответ", "Answer")}</th>
            <th>{tr("Итог", "Result")}</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.player.id}>
              <td>
                <PlayerAvatar
                  avatarId={result.player.avatarId}
                  customAvatarDataUrl={result.player.customAvatarDataUrl}
                  alt={tr("Аватар игрока", "Player avatar")}
                  size="sm"
                />{" "}
                {result.player.name}
              </td>
              <td>{result.bet}</td>
              <td>{result.answer || tr("Нет ответа", "No answer")}</td>
              <td>{result.scoreDelta > 0 ? `+${result.scoreDelta}` : result.scoreDelta}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="final-round__actions">
        <button
          className="final-round__button final-round__button--primary"
          type="button"
          onClick={onApplyFinalResults}
        >
          {tr("Показать итог игры", "Show game result")}
        </button>
      </div>
    </section>
  );
}
