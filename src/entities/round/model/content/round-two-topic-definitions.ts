import { ROUND_TWO_TOPIC_DEFINITIONS_PART_ONE } from "./round-two-topic-definitions.part-one";
import { ROUND_TWO_TOPIC_DEFINITIONS_PART_TWO } from "./round-two-topic-definitions.part-two";

type LocalizedText = { en: string; ru: string };
type QuestionPair = [text: LocalizedText, answer: LocalizedText];

export interface RoundTwoTopicDefinition {
  id: string;
  title: LocalizedText;
  pairs: QuestionPair[];
}

export const ROUND_TWO_TOPIC_DEFINITIONS: RoundTwoTopicDefinition[] = [
  ...ROUND_TWO_TOPIC_DEFINITIONS_PART_ONE,
  ...ROUND_TWO_TOPIC_DEFINITIONS_PART_TWO
];
