import { getRoundOneTopics, type RoundOneTopicDefinition } from "./round-one-content";
import { isAnswerMatch } from "../../../../shared/lib/answer-matching";
import type { RoundOneQuestion, RoundOneTopic } from "./round-one.types";

type AppLanguage = "en" | "ru";

export interface RoundOneQuestionLookupResult {
  topic: RoundOneTopic;
  question: RoundOneQuestion;
}

export const ROUND_ONE_TOTAL_QUESTIONS = getRoundOneTopics("en").reduce(
  (count, topic) => count + topic.questions.length,
  0
);

export function findRoundOneQuestionById(
  questionId: string | null,
  language: AppLanguage = "en",
  topicDefinitions?: RoundOneTopicDefinition[]
): RoundOneQuestionLookupResult | null {
  if (!questionId) {
    return null;
  }

  const roundTopics = getRoundOneTopics(language, topicDefinitions);

  for (const topic of roundTopics) {
    for (const question of topic.questions) {
      if (question.id === questionId) {
        return { topic, question };
      }
    }
  }

  return null;
}

export function isRoundOneAnswerCorrect(userAnswer: string, expectedAnswer: string): boolean {
  return isAnswerMatch(userAnswer, expectedAnswer);
}
