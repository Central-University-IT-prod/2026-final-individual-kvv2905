import { ROUND_ONE_TOPIC_DEFINITIONS_PART_ONE } from "./round-one-topic-definitions.part-one";
import { ROUND_ONE_TOPIC_DEFINITIONS_PART_TWO } from "./round-one-topic-definitions.part-two";

type LocalizedText = { en: string; ru: string };
type QuestionPair = [text: LocalizedText, answer: LocalizedText];

export interface RoundOneTopicDefinition {
  id: string;
  title: LocalizedText;
  pairs: QuestionPair[];
}

export const ROUND_ONE_TOPIC_DEFINITIONS: RoundOneTopicDefinition[] = [
  ...ROUND_ONE_TOPIC_DEFINITIONS_PART_ONE,
  ...ROUND_ONE_TOPIC_DEFINITIONS_PART_TWO
];
