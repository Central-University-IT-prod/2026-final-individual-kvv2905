import { Link } from "react-router-dom";

interface DevPageHeaderProps {
  tr: (ru: string, en: string) => string;
  canSkipRounds: boolean;
  onSkipToRoundTwo: () => void;
  onSkipToFinal: () => void;
  onDisableDevMode: () => void;
}

export function DevPageHeader({
  tr,
  canSkipRounds,
  onSkipToRoundTwo,
  onSkipToFinal,
  onDisableDevMode
}: DevPageHeaderProps) {
  return (
    <header>
      <h1>Dev-mode</h1>
      <p>
        {tr(
          "Инструменты для проверки спецвопросов, ответов и очков.",
          "Tools for testing special questions, answers, and scores."
        )}
      </p>
      <div className="dev-page__row">
        <Link className="dev-page__link" to="/">
          {tr("К подготовке", "Back to setup")}
        </Link>
        <Link className="dev-page__link" to="/round/1/board">
          {tr("К раунду 1", "Go to round 1")}
        </Link>
        <Link className="dev-page__link" to="/round/2/board">
          {tr("К раунду 2", "Go to round 2")}
        </Link>
        <Link className="dev-page__link" to="/final">
          {tr("К входу в финал", "Go to final entry")}
        </Link>
        <Link className="dev-page__link" to="/result">
          {tr("К результатам", "Go to result")}
        </Link>
      </div>
      <div className="dev-page__row">
        <button
          className="dev-page__button dev-page__button--primary"
          type="button"
          onClick={onSkipToRoundTwo}
          disabled={!canSkipRounds}
        >
          {tr("Пропустить к раунду 2", "Skip to round 2")}
        </button>
        <button
          className="dev-page__button dev-page__button--primary"
          type="button"
          onClick={onSkipToFinal}
          disabled={!canSkipRounds}
        >
          {tr("Пропустить к финалу", "Skip to final")}
        </button>
        <button className="dev-page__button" type="button" onClick={onDisableDevMode}>
          {tr("Выключить dev-mode", "Disable dev-mode")}
        </button>
      </div>
    </header>
  );
}
