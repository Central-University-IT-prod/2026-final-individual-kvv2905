import { FINAL_ROUND_CONTENT, type FinalRoundLocalizedContent } from "../final/final-round";
import {
  ROUND_ONE_TOPIC_DEFINITIONS,
  type RoundOneTopicDefinition
} from "../content/round-one-content";
import {
  ROUND_TWO_TOPIC_DEFINITIONS,
  type RoundTwoTopicDefinition
} from "../content/round-two-content";
import {
  ROUND_ONE_CAT_QUESTIONS_LOCALIZED,
  ROUND_TWO_CAT_QUESTIONS_LOCALIZED,
  type LocalizedCatQuestionContent
} from "../special/special-content";
import { isNonEmptyString, isRecord, validateQuestionPackData } from "./question-pack.validation";

export { validateQuestionPackData } from "./question-pack.validation";

export const QUESTION_PACK_SCHEMA_VERSION = 1;

export interface QuestionPackData {
  roundOneTopics: RoundOneTopicDefinition[];
  roundTwoTopics: RoundTwoTopicDefinition[];
  roundOneCatQuestions: LocalizedCatQuestionContent[];
  roundTwoCatQuestions: LocalizedCatQuestionContent[];
  finalRound: FinalRoundLocalizedContent;
}

export interface QuestionPackDocument {
  schemaVersion: typeof QUESTION_PACK_SCHEMA_VERSION;
  name: string;
  data: QuestionPackData;
}

function cloneValue<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function createBuiltInQuestionPackData(): QuestionPackData {
  return cloneValue({
    roundOneTopics: ROUND_ONE_TOPIC_DEFINITIONS,
    roundTwoTopics: ROUND_TWO_TOPIC_DEFINITIONS,
    roundOneCatQuestions: ROUND_ONE_CAT_QUESTIONS_LOCALIZED,
    roundTwoCatQuestions: ROUND_TWO_CAT_QUESTIONS_LOCALIZED,
    finalRound: FINAL_ROUND_CONTENT
  });
}
export function parseQuestionPackDocument(rawJson: string): {
  document: QuestionPackDocument | null;
  error: string | null;
} {
  let parsedValue: unknown;

  try {
    parsedValue = JSON.parse(rawJson);
  } catch {
    return {
      document: null,
      error: "Invalid JSON file."
    };
  }

  if (!isRecord(parsedValue)) {
    return {
      document: null,
      error: "Pack file must contain a JSON object."
    };
  }

  if (parsedValue.schemaVersion !== QUESTION_PACK_SCHEMA_VERSION) {
    return {
      document: null,
      error: `Unsupported schemaVersion. Expected ${QUESTION_PACK_SCHEMA_VERSION}.`
    };
  }

  if (!isNonEmptyString(parsedValue.name)) {
    return {
      document: null,
      error: "Pack name is required."
    };
  }

  const validationError = validateQuestionPackData(parsedValue.data);

  if (validationError) {
    return {
      document: null,
      error: validationError
    };
  }

  return {
    document: {
      schemaVersion: QUESTION_PACK_SCHEMA_VERSION,
      name: parsedValue.name.trim(),
      data: cloneValue(parsedValue.data as QuestionPackData)
    },
    error: null
  };
}
