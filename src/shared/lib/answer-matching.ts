function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:()"']/g, "")
    .replace(/\s+/g, " ");
}

function levenshteinDistance(left: string, right: string): number {
  const leftLength = left.length;
  const rightLength = right.length;

  if (leftLength === 0 || rightLength === 0) {
    return Math.max(leftLength, rightLength);
  }

  const matrix: number[][] = Array.from({ length: leftLength + 1 }, () =>
    Array.from({ length: rightLength + 1 }, () => 0)
  );

  for (let leftIndex = 0; leftIndex <= leftLength; leftIndex += 1) {
    matrix[leftIndex]![0] = leftIndex;
  }

  for (let rightIndex = 0; rightIndex <= rightLength; rightIndex += 1) {
    matrix[0]![rightIndex] = rightIndex;
  }

  for (let leftIndex = 1; leftIndex <= leftLength; leftIndex += 1) {
    for (let rightIndex = 1; rightIndex <= rightLength; rightIndex += 1) {
      const replaceCost = left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1;
      matrix[leftIndex]![rightIndex] = Math.min(
        matrix[leftIndex - 1]![rightIndex]! + 1,
        matrix[leftIndex]![rightIndex - 1]! + 1,
        matrix[leftIndex - 1]![rightIndex - 1]! + replaceCost
      );
    }
  }

  return matrix[leftLength]![rightLength]!;
}

function splitExpectedAnswers(expectedAnswer: string): string[] {
  return expectedAnswer
    .split("|")
    .map((answer) => normalizeAnswer(answer))
    .filter((answer) => answer.length > 0);
}

export function isAnswerMatch(userAnswer: string, expectedAnswer: string): boolean {
  const normalizedUserAnswer = normalizeAnswer(userAnswer);

  if (!normalizedUserAnswer) {
    return false;
  }

  const expectedAnswers = splitExpectedAnswers(expectedAnswer);

  for (const normalizedExpectedAnswer of expectedAnswers) {
    if (normalizedUserAnswer === normalizedExpectedAnswer) {
      return true;
    }

    const maxDistance = normalizedExpectedAnswer.length >= 8 ? 2 : 1;
    const distance = levenshteinDistance(normalizedUserAnswer, normalizedExpectedAnswer);

    if (distance <= maxDistance) {
      return true;
    }
  }

  return false;
}
