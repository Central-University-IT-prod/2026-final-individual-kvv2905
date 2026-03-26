import { getRoundTwoTopics, type RoundTwoTopicDefinition } from "./round-two-content";
import { isAnswerMatch } from "../../../../shared/lib/answer-matching";
import type { RoundTwoQuestion, RoundTwoTopic } from "./round-two.types";

type AppLanguage = "en" | "ru";

export interface RoundTwoQuestionLookupResult {
  topic: RoundTwoTopic;
  question: RoundTwoQuestion;
}

export const ROUND_TWO_TOTAL_QUESTIONS = getRoundTwoTopics("en").reduce(
  (count, topic) => count + topic.questions.length,
  0
);

export function findRoundTwoQuestionById(
  questionId: string | null,
  language: AppLanguage = "en",
  topicDefinitions?: RoundTwoTopicDefinition[]
): RoundTwoQuestionLookupResult | null {
  if (!questionId) {
    return null;
  }

  const roundTopics = getRoundTwoTopics(language, topicDefinitions);

  for (const topic of roundTopics) {
    for (const question of topic.questions) {
      if (question.id === questionId) {
        return { topic, question };
      }
    }
  }

  return null;
}

export function isRoundTwoAnswerCorrect(userAnswer: string, expectedAnswer: string): boolean {
  return isAnswerMatch(userAnswer, expectedAnswer);
}
