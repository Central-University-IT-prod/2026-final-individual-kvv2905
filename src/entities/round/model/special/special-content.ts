import type { CatQuestionContent } from "./special-questions";
import { ROUND_ONE_CAT_QUESTIONS_LOCALIZED } from "./special-content.round-one-localized";
import { ROUND_TWO_CAT_QUESTIONS_LOCALIZED } from "./special-content.round-two-localized";

type AppLanguage = "en" | "ru";
type LocalizedText = { en: string; ru: string };

export interface LocalizedCatQuestionContent {
  id: string;
  topic: LocalizedText;
  text: LocalizedText;
  answer: LocalizedText;
}

export const ROUND_ONE_CAT_STAKE_OPTIONS = [100, 500] as const;
export const ROUND_TWO_CAT_STAKE_OPTIONS = [200, 1000] as const;

function toCatQuestionContent(
  content: LocalizedCatQuestionContent,
  language: AppLanguage
): CatQuestionContent {
  return {
    id: content.id,
    topic: content.topic[language],
    text: content.text[language],
    answer: content.answer[language]
  };
}

function getLocalizedQuestionById(
  source: LocalizedCatQuestionContent[],
  questionId: string,
  language: AppLanguage
): CatQuestionContent | null {
  const question = source.find((item) => item.id === questionId);

  return question ? toCatQuestionContent(question, language) : null;
}

export const ROUND_ONE_CAT_QUESTIONS: CatQuestionContent[] = ROUND_ONE_CAT_QUESTIONS_LOCALIZED.map(
  (question) => toCatQuestionContent(question, "en")
);

export const ROUND_TWO_CAT_QUESTIONS: CatQuestionContent[] = ROUND_TWO_CAT_QUESTIONS_LOCALIZED.map(
  (question) => toCatQuestionContent(question, "en")
);

export function getRoundOneCatQuestions(
  language: AppLanguage,
  source: LocalizedCatQuestionContent[] = ROUND_ONE_CAT_QUESTIONS_LOCALIZED
): CatQuestionContent[] {
  return source.map((question) => toCatQuestionContent(question, language));
}

export function getRoundTwoCatQuestions(
  language: AppLanguage,
  source: LocalizedCatQuestionContent[] = ROUND_TWO_CAT_QUESTIONS_LOCALIZED
): CatQuestionContent[] {
  return source.map((question) => toCatQuestionContent(question, language));
}

export function localizeRoundOneCatQuestion(
  question: CatQuestionContent | null,
  language: AppLanguage,
  source: LocalizedCatQuestionContent[] = ROUND_ONE_CAT_QUESTIONS_LOCALIZED
): CatQuestionContent | null {
  if (!question) {
    return null;
  }

  return getLocalizedQuestionById(source, question.id, language) ?? question;
}

export function localizeRoundTwoCatQuestion(
  question: CatQuestionContent | null,
  language: AppLanguage,
  source: LocalizedCatQuestionContent[] = ROUND_TWO_CAT_QUESTIONS_LOCALIZED
): CatQuestionContent | null {
  if (!question) {
    return null;
  }

  return getLocalizedQuestionById(source, question.id, language) ?? question;
}

export { ROUND_ONE_CAT_QUESTIONS_LOCALIZED, ROUND_TWO_CAT_QUESTIONS_LOCALIZED };
