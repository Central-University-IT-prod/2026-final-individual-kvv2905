import type { RoundOneQuestion, RoundOneTopic } from "./round-one.types";
import {
  ROUND_ONE_TOPIC_DEFINITIONS,
  type RoundOneTopicDefinition
} from "./round-one-topic-definitions";

type AppLanguage = "en" | "ru";

const COSTS: RoundOneQuestion["cost"][] = [100, 200, 300, 400, 500];

function getLocalizedText(value: RoundOneTopicDefinition["title"], language: AppLanguage): string {
  return value[language];
}

function buildTopic(definition: RoundOneTopicDefinition, language: AppLanguage): RoundOneTopic {
  return {
    id: definition.id,
    title: getLocalizedText(definition.title, language),
    questions: definition.pairs.map((pair, index) => {
      const cost = COSTS[index];

      if (!cost) {
        throw new Error(`Round one cost is missing for topic "${definition.id}" index "${index}"`);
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

export function getRoundOneTopics(
  language: AppLanguage,
  topicDefinitions: RoundOneTopicDefinition[] = ROUND_ONE_TOPIC_DEFINITIONS
): RoundOneTopic[] {
  return topicDefinitions.map((topic) => buildTopic(topic, language));
}

export const ROUND_ONE_TOPICS: RoundOneTopic[] = getRoundOneTopics("en");

export { ROUND_ONE_TOPIC_DEFINITIONS };
export type { RoundOneTopicDefinition };
