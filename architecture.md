# Архитектура приложения

## Цели

- Реализовать полный офлайн-цикл игры: подготовка, два основных раунда, финал, итоговый экран.
- Сохранять и восстанавливать состояние при перезагрузке на любом этапе.
- Держать доменную логику отдельно от UI и роутинга.

## Стек

- React 18 + TypeScript + Vite.
- Zustand + `persist` для состояния игры и пользовательских настроек.
- React Router (`createBrowserRouter`) для явных экранов приложения.
- Playwright для e2e-проверок ключевых бизнес-сценариев.

## Фактическая структура проекта

```text
src/
  app/router/                     # маршруты приложения
  pages/                          # экранные страницы
    setup/
    round-one/
    round-two/
    final/
    dev/
    stats/
    not-found/
  features/                       # прикладные сценарии
    setup/ui/                     # форма подготовки + менеджер пакетов
    question/model/               # таймеры, persist-прогресс, обработчики normal/cat/auction
    question/ui/                  # шаблон экрана вопроса + секции
    preferences/ui/               # панель настроек (язык, звук, tts, reset)
    media/lib/                    # sound/tts инфраструктура
    i18n/model/                   # runtime локализация
    dev/ui/                       # dev dock для быстрого редактирования счёта
  entities/                       # доменные сущности
    player/model/                 # типы игрока, валидация, аватары
    player/ui/
    round/model/                  # контент, правила раундов, спецвопросы, валидация пакетов
  shared/lib/                     # общие утилиты (например fuzzy answer matching)
  store/                          # zustand stores
  styles/                         # scss-стили
```

## Роутинг

Маршруты определены в `src/app/router/app-router.tsx`:

- `/` — подготовка игроков.
- `/round/1/board` — табло первого раунда.
- `/round/1/question` — экран вопроса первого раунда.
- `/round/1/summary` — итоги первого раунда.
- `/round/2/board` — табло второго раунда.
- `/round/2/question` — экран вопроса второго раунда.
- `/round/2/summary` — итоги второго раунда.
- `/final` — вход в финал (фильтрация участников с положительным счётом).
- `/final/play` — ставки, ответы, раскрытие финала.
- `/result` — итоговая таблица и победитель.
- `/stats` — экран статистики партий.
- `/dev` — dev-инструменты.
- `*` — страница 404.

Особенность dev-route: страница `/dev` делает runtime-guard и редиректит на `/`, если dev-mode выключен.

## Слои состояния (Zustand)

Используются отдельные persisted stores:

- `setup-store` — черновики игроков, готовые игроки, текущий счёт.
- `round-one-store` — выбранный вопрос, сыгранные вопросы, спецвопросы раунда 1.
- `round-two-store` — аналогично для раунда 2 + инициализация chooser.
- `final-store` — стадия финала, секретные ставки, ответы, таймер, применение результата.
- `question-pack-store` — список импортированных пакетов, активный пакет.
- `preferences-store` — язык, звук, tts, анимации.
- `dev-store` — флаг включения dev-mode.
- `stats-store` — история партий и агрегированная статистика побед.

Дополнительно, для экрана вопроса normal/cat/auction хранится фазовый прогресс в `localStorage` через отдельные ключи (`question-progress-persist`), чтобы корректно восстанавливать этап вопроса после reload.

## Игровые фазы и переходы

Высокоуровневый поток:

1. Setup (`/`) -> старт игры.
2. Round 1 Board -> Question -> Round 1 Summary.
3. Round 2 Board -> Question -> Round 2 Summary.
4. Final Entry (`/final`) -> Final Play (`/final/play`) -> Result (`/result`).

Внутри экрана вопроса используется шаблон `RoundQuestionPageTemplate`, где тип вопроса определяется из `specialQuestionMap`:

- normal: buzz-in, повторные попытки, таймер.
- cat: передача игроку, фиксированная ставка, одиночный ответ.
- auction: торги, all-in правила, ответ победителя торгов.

## Экстрафичи и их место в коде

- Персонажи игроков (картинки + upload): `entities/player/*`, `features/setup/ui/player-setup.tsx`.
- Импорт/экспорт пакетов: `entities/round/model/question-pack.ts`, `store/question-pack-store.ts`, `features/setup/ui/question-pack-manager.tsx`.
- Статистика игр: `store/stats-store.ts`, `pages/stats/stats-page.tsx`.
- Улучшенная проверка ответа: `shared/lib/answer-matching.ts`.
- Звуки: `features/media/lib/game-sounds.ts`.
- Озвучка вопросов: `features/media/lib/speech.ts`, настройки в `preferences-store`.
- Перевод интерфейса RU/EN: `features/i18n/*`, переключение в `PreferencesBar`.
- Переключаемые анимации: CSS + флаг `animationsEnabled` в `preferences-store`.

## Технические заметки

- `App.tsx` монтирует `RouterProvider`, `PreferencesBar` и `DevScoreDock` глобально.
- Reset игры в панели настроек очищает игровые persisted keys и перезагружает сессию.
- Контент раундов поддерживает активный пользовательский пакет вопросов без изменения кода роутов/страниц.
