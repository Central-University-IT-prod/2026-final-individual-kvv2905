import { isLocalizedText, isNonEmptyString, isRecord } from "./question-pack.validation-helpers";

const MIN_CAT_QUESTIONS = 4;

function validateCatQuestionShape(
  roundLabel: string,
  question: unknown,
  index: number,
  questionIds: Set<string>
): { id: string } | { error: string } {
  if (!isRecord(question)) {
    return { error: `${roundLabel}: cat question #${index + 1} has invalid structure.` };
  }

  if (!isNonEmptyString(question.id)) {
    return { error: `${roundLabel}: cat question #${index + 1} must have non-empty id.` };
  }

  if (questionIds.has(question.id)) {
    return { error: `${roundLabel}: duplicate cat question id "${question.id}".` };
  }

  if (!isLocalizedText(question.topic)) {
    return {
      error: `${roundLabel}: cat question "${question.id}" must have localized topic (en/ru).`
    };
  }

  if (!isLocalizedText(question.text)) {
    return {
      error: `${roundLabel}: cat question "${question.id}" must have localized text (en/ru).`
    };
  }

  if (!isLocalizedText(question.answer)) {
    return {
      error: `${roundLabel}: cat question "${question.id}" must have localized answer (en/ru).`
    };
  }

  questionIds.add(question.id);
  return { id: question.id };
}

export function validateCatQuestions(roundLabel: string, questions: unknown): string | null {
  if (!Array.isArray(questions)) {
    return `${roundLabel}: cat questions must be an array.`;
  }

  if (questions.length < MIN_CAT_QUESTIONS) {
    return `${roundLabel}: at least ${MIN_CAT_QUESTIONS} cat questions are required.`;
  }

  const questionIds = new Set<string>();

  for (const [index, question] of questions.entries()) {
    const validatedQuestion = validateCatQuestionShape(roundLabel, question, index, questionIds);

    if ("error" in validatedQuestion) {
      return validatedQuestion.error;
    }
  }

  return null;
}
