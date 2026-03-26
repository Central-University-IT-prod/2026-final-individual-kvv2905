import { Link } from "react-router-dom";
import { useLocaleText } from "../../features/i18n/model";

export function NotFoundPage() {
  const { tr } = useLocaleText();

  return (
    <main className="setup">
      <h1>{tr("Страница не найдена", "Page not found")}</h1>
      <p>{tr("Похоже, такого маршрута нет.", "Looks like this route does not exist.")}</p>
      <p>
        <Link to="/">{tr("Вернуться к подготовке игры", "Back to setup")}</Link>
      </p>
    </main>
  );
}
