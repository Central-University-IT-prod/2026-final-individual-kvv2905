import type { RoundTwoQuestion, RoundTwoTopic } from "./round-two.types";
import {
  ROUND_TWO_TOPIC_DEFINITIONS,
  type RoundTwoTopicDefinition
} from "./round-two-topic-definitions";

type AppLanguage = "en" | "ru";

const COSTS: RoundTwoQuestion["cost"][] = [200, 400, 600, 800, 1000];

function getLocalizedText(value: RoundTwoTopicDefinition["title"], language: AppLanguage): string {
  return value[language];
}

function buildTopic(definition: RoundTwoTopicDefinition, language: AppLanguage): RoundTwoTopic {
  return {
    id: definition.id,
    title: getLocalizedText(definition.title, language),
    questions: definition.pairs.map((pair, index) => {
      const cost = COSTS[index];

      if (!cost) {
        throw new Error(`Round two cost is missing for topic "${definition.id}" index "${index}"`);
      }

      return {
        id: `${definition.id}-${index + 1}`,
        cost,
        text: getLocalizedText(pair[0], language),
        answer: getLocalizedText(pair[1], language)
      };
    })
  };
}

export function getRoundTwoTopics(
  language: AppLanguage,
  topicDefinitions: RoundTwoTopicDefinition[] = ROUND_TWO_TOPIC_DEFINITIONS
): RoundTwoTopic[] {
  return topicDefinitions.map((topic) => buildTopic(topic, language));
}

export const ROUND_TWO_TOPICS: RoundTwoTopic[] = getRoundTwoTopics("en");

export { ROUND_TWO_TOPIC_DEFINITIONS };
export type { RoundTwoTopicDefinition };
