export type SpecialQuestionType = "cat" | "auction";

export type SpecialQuestionMap = Record<string, SpecialQuestionType>;

export interface CatQuestionContent {
  id: string;
  topic: string;
  text: string;
  answer: string;
}

export type CatQuestionAssignmentMap = Record<string, CatQuestionContent>;

const SPECIAL_QUESTION_COUNTS = {
  cat: 2,
  auction: 2
} as const;

function shuffleItems<T>(items: T[]): T[] {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const currentValue = shuffled[index];
    const randomValue = shuffled[randomIndex];

    if (currentValue === undefined || randomValue === undefined) {
      continue;
    }

    shuffled[index] = randomValue;
    shuffled[randomIndex] = currentValue;
  }

  return shuffled;
}

export function buildSpecialQuestionMap(questionIds: string[]): SpecialQuestionMap {
  const uniqueQuestionIds = Array.from(new Set(questionIds));
  const totalRequired = SPECIAL_QUESTION_COUNTS.cat + SPECIAL_QUESTION_COUNTS.auction;

  if (uniqueQuestionIds.length < totalRequired) {
    return {};
  }

  const shuffled = shuffleItems(uniqueQuestionIds);
  const specialQuestionMap: SpecialQuestionMap = {};

  for (const questionId of shuffled.slice(0, SPECIAL_QUESTION_COUNTS.cat)) {
    specialQuestionMap[questionId] = "cat";
  }

  for (const questionId of shuffled.slice(SPECIAL_QUESTION_COUNTS.cat, totalRequired)) {
    specialQuestionMap[questionId] = "auction";
  }

  return specialQuestionMap;
}

export function buildCatQuestionAssignments(
  specialQuestionMap: SpecialQuestionMap,
  catQuestionPool: CatQuestionContent[]
): CatQuestionAssignmentMap {
  const catQuestionIds = Object.entries(specialQuestionMap)
    .filter(([, questionType]) => questionType === "cat")
    .map(([questionId]) => questionId);

  if (catQuestionIds.length === 0 || catQuestionPool.length === 0) {
    return {};
  }

  const shuffledPool = shuffleItems(catQuestionPool);
  const assignmentMap: CatQuestionAssignmentMap = {};

  for (const [index, questionId] of catQuestionIds.entries()) {
    const catQuestion = shuffledPool[index % shuffledPool.length];

    if (!catQuestion) {
      continue;
    }

    assignmentMap[questionId] = catQuestion;
  }

  return assignmentMap;
}
