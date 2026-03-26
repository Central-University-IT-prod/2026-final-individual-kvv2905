export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function isLocalizedText(value: unknown): value is {
  en: string;
  ru: string;
} {
  if (!isRecord(value)) {
    return false;
  }

  return isNonEmptyString(value.en) && isNonEmptyString(value.ru);
}
