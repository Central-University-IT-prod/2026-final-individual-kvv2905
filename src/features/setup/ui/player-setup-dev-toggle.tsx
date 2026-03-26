import { Link } from "react-router-dom";

interface PlayerSetupDevToggleProps {
  isDevEnabled: boolean;
  setDevEnabled: (value: boolean) => void;
  tr: (ru: string, en: string) => string;
}

export function PlayerSetupDevToggle({
  isDevEnabled,
  setDevEnabled,
  tr
}: PlayerSetupDevToggleProps) {
  return (
    <section className="setup__dev-toggle" aria-label={tr("Режим разработчика", "Developer mode")}>
      <label className="setup__dev-label" htmlFor="dev-mode-toggle">
        <input
          className="setup__dev-checkbox"
          id="dev-mode-toggle"
          type="checkbox"
          checked={isDevEnabled}
          onChange={(event) => setDevEnabled(event.target.checked)}
        />
        <span className="setup__dev-label-text">{tr("Включить dev-mode", "Enable dev-mode")}</span>
      </label>
      {isDevEnabled && (
        <p className="setup__dev-link-wrap">
          <Link className="setup__next-link" to="/dev">
            {tr("Открыть dev tools", "Open dev tools")}
          </Link>
        </p>
      )}
    </section>
  );
}
