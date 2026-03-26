import { validateCatQuestions } from "./question-pack.cat-validation";
import { validateTopicDefinitions } from "./question-pack.topic-validation";
import { isLocalizedText, isRecord } from "./question-pack.validation-helpers";

export { isNonEmptyString, isRecord } from "./question-pack.validation-helpers";

export function validateQuestionPackData(rawData: unknown): string | null {
  if (!isRecord(rawData)) {
    return "Pack data must be an object.";
  }

  const crossRoundTitles = new Set<string>();
  const roundOneValidationError = validateTopicDefinitions(
    "Round 1",
    rawData.roundOneTopics,
    crossRoundTitles
  );

  if (roundOneValidationError) {
    return roundOneValidationError;
  }

  const roundTwoValidationError = validateTopicDefinitions(
    "Round 2",
    rawData.roundTwoTopics,
    crossRoundTitles
  );

  if (roundTwoValidationError) {
    return roundTwoValidationError;
  }

  const roundOneCatValidationError = validateCatQuestions("Round 1", rawData.roundOneCatQuestions);

  if (roundOneCatValidationError) {
    return roundOneCatValidationError;
  }

  const roundTwoCatValidationError = validateCatQuestions("Round 2", rawData.roundTwoCatQuestions);

  if (roundTwoCatValidationError) {
    return roundTwoCatValidationError;
  }

  if (!isRecord(rawData.finalRound)) {
    return "Final round content must be an object.";
  }

  if (!isLocalizedText(rawData.finalRound.theme)) {
    return "Final round theme must be localized (en/ru).";
  }

  if (!isLocalizedText(rawData.finalRound.question)) {
    return "Final round question must be localized (en/ru).";
  }

  if (!isLocalizedText(rawData.finalRound.answer)) {
    return "Final round answer must be localized (en/ru).";
  }

  return null;
}
