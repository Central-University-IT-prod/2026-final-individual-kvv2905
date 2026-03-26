interface PersistedQuestionProgress<TProgress> {
  questionId: string;
  progress: TProgress;
}

export function loadQuestionProgress<TProgress>(
  storageKey: string,
  questionId: string | null
): TProgress | null {
  if (!questionId) {
    return null;
  }

  try {
    const serializedValue = localStorage.getItem(storageKey);

    if (!serializedValue) {
      return null;
    }

    const parsedValue = JSON.parse(serializedValue) as PersistedQuestionProgress<TProgress>;

    if (!parsedValue || parsedValue.questionId !== questionId) {
      return null;
    }

    return parsedValue.progress;
  } catch {
    return null;
  }
}

export function saveQuestionProgress<TProgress>(
  storageKey: string,
  questionId: string | null,
  progress: TProgress
): void {
  if (!questionId) {
    return;
  }

  const payload: PersistedQuestionProgress<TProgress> = {
    questionId,
    progress
  };

  localStorage.setItem(storageKey, JSON.stringify(payload));
}

export function clearQuestionProgress(storageKey: string): void {
  localStorage.removeItem(storageKey);
}
