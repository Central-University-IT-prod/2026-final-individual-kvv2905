import { useRoundOneStore } from "../../../store/round-one-store";
import { useRoundTwoStore } from "../../../store/round-two-store";

export function useActiveQuestionPath(): string | null {
  const roundOneSelectedQuestionId = useRoundOneStore((state) => state.selectedQuestionId);
  const roundTwoSelectedQuestionId = useRoundTwoStore((state) => state.selectedQuestionId);

  if (roundOneSelectedQuestionId) {
    return "/round/1/question";
  }

  if (roundTwoSelectedQuestionId) {
    return "/round/2/question";
  }

  return null;
}
