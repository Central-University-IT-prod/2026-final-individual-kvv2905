import type { AppLanguage } from "../../../store/preferences-store";

const STATIC_IMPORT_ERROR_TRANSLATIONS: Record<string, string> = {
  "Invalid JSON file.": "Некорректный JSON-файл.",
  "Pack file must contain a JSON object.": "Файл пакета должен содержать JSON-объект.",
  "Pack name is required.": "Нужно указать название пакета.",
  "Pack data must be an object.": "Данные пакета должны быть объектом.",
  "Final round content must be an object.": "Контент финального раунда должен быть объектом.",
  "Final round theme must be localized (en/ru).":
    "Тема финального раунда должна быть локализована (en/ru).",
  "Final round question must be localized (en/ru).":
    "Вопрос финального раунда должен быть локализован (en/ru).",
  "Final round answer must be localized (en/ru).":
    "Ответ финального раунда должен быть локализован (en/ru)."
};

const ROUND_IMPORT_ERROR_TRANSLATION_RULES: Array<[RegExp, string]> = [
  [/^(Раунд [12]): topics must be an array\.$/, "$1: темы должны быть массивом."],
  [/^(Раунд [12]): exactly (\d+) topics are required\.$/, "$1: требуется ровно $2 тем."],
  [
    /^(Раунд [12]): topic #(\d+) has invalid structure\.$/,
    "$1: тема №$2 имеет неверную структуру."
  ],
  [
    /^(Раунд [12]): topic #(\d+) must have non-empty id\.$/,
    "$1: у темы №$2 должен быть непустой id."
  ],
  [/^(Раунд [12]): duplicate topic id "(.+)"\.$/, '$1: дублируется id темы "$2".'],
  [
    /^(Раунд [12]): topic "(.+)" must have localized title \(en\/ru\)\.$/,
    '$1: у темы "$2" должен быть локализованный заголовок (en/ru).'
  ],
  [/^(Раунд [12]): duplicate topic title "(.+)"\.$/, '$1: дублируется заголовок темы "$2".'],
  [
    /^(Раунд [12]): topic "(.+)" repeats in another round\.$/,
    '$1: тема "$2" повторяется в другом раунде.'
  ],
  [
    /^(Раунд [12]): topic "(.+)" must have pairs array\.$/,
    '$1: у темы "$2" должен быть массив pairs.'
  ],
  [
    /^(Раунд [12]): topic "(.+)" must have exactly (\d+) questions\.$/,
    '$1: у темы "$2" должно быть ровно $3 вопросов.'
  ],
  [
    /^(Раунд [12]): topic "(.+)" question #(\d+) must contain \[text, answer\]\.$/,
    '$1: в теме "$2" вопрос №$3 должен содержать [text, answer].'
  ],
  [
    /^(Раунд [12]): topic "(.+)" question #(\d+) must contain localized text and answer\.$/,
    '$1: в теме "$2" вопрос №$3 должен содержать локализованные text и answer.'
  ],
  [
    /^(Раунд [12]): cat questions must be an array\.$/,
    "$1: вопросы «Кот в мешке» должны быть массивом."
  ],
  [
    /^(Раунд [12]): at least (\d+) cat questions are required\.$/,
    "$1: требуется минимум $2 вопросов «Кот в мешке»."
  ],
  [
    /^(Раунд [12]): cat question #(\d+) has invalid structure\.$/,
    "$1: вопрос «Кот в мешке» №$2 имеет неверную структуру."
  ],
  [
    /^(Раунд [12]): cat question #(\d+) must have non-empty id\.$/,
    "$1: у вопроса «Кот в мешке» №$2 должен быть непустой id."
  ],
  [
    /^(Раунд [12]): duplicate cat question id "(.+)"\.$/,
    '$1: дублируется id вопроса «Кот в мешке» "$2".'
  ],
  [
    /^(Раунд [12]): cat question "(.+)" must have localized topic \(en\/ru\)\.$/,
    '$1: у вопроса «Кот в мешке» "$2" должна быть локализованная тема (en/ru).'
  ],
  [
    /^(Раунд [12]): cat question "(.+)" must have localized text \(en\/ru\)\.$/,
    '$1: у вопроса «Кот в мешке» "$2" должен быть локализованный текст (en/ru).'
  ],
  [
    /^(Раунд [12]): cat question "(.+)" must have localized answer \(en\/ru\)\.$/,
    '$1: у вопроса «Кот в мешке» "$2" должен быть локализованный ответ (en/ru).'
  ]
];

export function localizeImportError(error: string, language: AppLanguage): string {
  if (language === "en") {
    return error;
  }

  const staticTranslation = STATIC_IMPORT_ERROR_TRANSLATIONS[error];

  if (staticTranslation) {
    return staticTranslation;
  }

  const schemaMatch = error.match(/^Unsupported schemaVersion\. Expected (\d+)\.$/);

  if (schemaMatch) {
    return `Неподдерживаемая версия схемы. Ожидается ${schemaMatch[1]}.`;
  }

  const roundScopedError = error.replace(/^Round 1:/, "Раунд 1:").replace(/^Round 2:/, "Раунд 2:");

  for (const [pattern, replacement] of ROUND_IMPORT_ERROR_TRANSLATION_RULES) {
    if (pattern.test(roundScopedError)) {
      return roundScopedError.replace(pattern, replacement);
    }
  }

  return roundScopedError;
}
