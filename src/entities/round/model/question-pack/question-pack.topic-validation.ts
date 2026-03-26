import { isLocalizedText, isNonEmptyString, isRecord } from "./question-pack.validation-helpers";

const TOPICS_PER_ROUND = 6;
const QUESTIONS_PER_TOPIC = 5;

function toNormalizedTopicTitleKey(value: { en: string; ru: string }): string {
  return `${value.en.trim().toLowerCase()}|${value.ru.trim().toLowerCase()}`;
}

function validateTopicHeader(
  roundLabel: string,
  topic: unknown,
  topicIndex: number,
  topicIds: Set<string>
): { id: string; title: { en: string; ru: string }; pairs: unknown } | { error: string } {
  if (!isRecord(topic)) {
    return { error: `${roundLabel}: topic #${topicIndex + 1} has invalid structure.` };
  }

  if (!isNonEmptyString(topic.id)) {
    return { error: `${roundLabel}: topic #${topicIndex + 1} must have non-empty id.` };
  }

  if (topicIds.has(topic.id)) {
    return { error: `${roundLabel}: duplicate topic id "${topic.id}".` };
  }

  if (!isLocalizedText(topic.title)) {
    return { error: `${roundLabel}: topic "${topic.id}" must have localized title (en/ru).` };
  }

  topicIds.add(topic.id);
  return {
    id: topic.id,
    title: topic.title,
    pairs: topic.pairs
  };
}

function validateTopicTitleUniqueness(
  roundLabel: string,
  topicTitle: { en: string; ru: string },
  topicTitles: Set<string>,
  crossRoundTitles: Set<string>
): string | null {
  const sameRoundKey = toNormalizedTopicTitleKey(topicTitle);

  if (topicTitles.has(sameRoundKey)) {
    return `${roundLabel}: duplicate topic title "${topicTitle.en}".`;
  }

  if (crossRoundTitles.has(sameRoundKey)) {
    return `${roundLabel}: topic "${topicTitle.en}" repeats in another round.`;
  }

  topicTitles.add(sameRoundKey);
  crossRoundTitles.add(sameRoundKey);

  return null;
}

function validateTopicPairs(roundLabel: string, topicId: string, pairs: unknown): string | null {
  if (!Array.isArray(pairs)) {
    return `${roundLabel}: topic "${topicId}" must have pairs array.`;
  }

  if (pairs.length !== QUESTIONS_PER_TOPIC) {
    return `${roundLabel}: topic "${topicId}" must have exactly ${QUESTIONS_PER_TOPIC} questions.`;
  }

  for (const [pairIndex, pair] of pairs.entries()) {
    if (!Array.isArray(pair) || pair.length !== 2) {
      return `${roundLabel}: topic "${topicId}" question #${pairIndex + 1} must contain [text, answer].`;
    }

    if (!isLocalizedText(pair[0]) || !isLocalizedText(pair[1])) {
      return `${roundLabel}: topic "${topicId}" question #${pairIndex + 1} must contain localized text and answer.`;
    }
  }

  return null;
}

export function validateTopicDefinitions(
  roundLabel: string,
  topics: unknown,
  crossRoundTitles: Set<string>
): string | null {
  if (!Array.isArray(topics)) {
    return `${roundLabel}: topics must be an array.`;
  }

  if (topics.length !== TOPICS_PER_ROUND) {
    return `${roundLabel}: exactly ${TOPICS_PER_ROUND} topics are required.`;
  }

  const topicIds = new Set<string>();
  const topicTitles = new Set<string>();

  for (const [topicIndex, topic] of topics.entries()) {
    const validatedTopic = validateTopicHeader(roundLabel, topic, topicIndex, topicIds);

    if ("error" in validatedTopic) {
      return validatedTopic.error;
    }

    const titleError = validateTopicTitleUniqueness(
      roundLabel,
      validatedTopic.title,
      topicTitles,
      crossRoundTitles
    );

    if (titleError) {
      return titleError;
    }

    const pairsError = validateTopicPairs(roundLabel, validatedTopic.id, validatedTopic.pairs);

    if (pairsError) {
      return pairsError;
    }
  }

  return null;
}
