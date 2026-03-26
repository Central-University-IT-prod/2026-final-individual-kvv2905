import { isAnswerMatch } from "../../../../shared/lib/answer-matching";

type AppLanguage = "en" | "ru";
type LocalizedText = { en: string; ru: string };

export interface FinalRoundLocalizedContent {
  theme: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FINAL_ROUND_CONTENT: FinalRoundLocalizedContent = {
  theme: {
    en: "Space",
    ru: "Космос"
  },
  question: {
    en: "What is the name of the galaxy that contains the Solar System?",
    ru: "Как называется галактика, в которой находится Солнечная система?"
  },
  answer: {
    en: "Milky Way",
    ru: "Млечный Путь"
  }
};

export function getFinalRoundContent(
  language: AppLanguage,
  source: FinalRoundLocalizedContent = FINAL_ROUND_CONTENT
): { theme: string; question: string; answer: string } {
  return {
    theme: source.theme[language],
    question: source.question[language],
    answer: source.answer[language]
  };
}

export const FINAL_ROUND_THEME = FINAL_ROUND_CONTENT.theme.en;

export const FINAL_ROUND_QUESTION = FINAL_ROUND_CONTENT.question.en;

export const FINAL_ROUND_ANSWER = FINAL_ROUND_CONTENT.answer.en;

export function isFinalRoundAnswerCorrect(
  userAnswer: string,
  source: FinalRoundLocalizedContent = FINAL_ROUND_CONTENT
): boolean {
  return isAnswerMatch(userAnswer, `${source.answer.en}|${source.answer.ru}`);
}
