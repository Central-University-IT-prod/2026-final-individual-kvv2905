import { useAutoCloseOnCondition } from "../effects";
import {
  shouldEnableNormalAutoClose,
  shouldEnableSpecialAutoClose
} from "./use-round-question-page-resolvers";

const SPECIAL_INCORRECT_REVEAL_MS = 2200;

interface UseRoundQuestionPageAutoCloseParams {
  isDevEnabled: boolean;
  isProgressHydrated: boolean;
  isNormalQuestion: boolean;
  hasSelectedQuestion: boolean;
  shouldRevealCorrectAnswer: boolean;
  shouldRevealCatCorrectAnswer: boolean;
  shouldRevealAuctionCorrectAnswer: boolean;
  onFinishQuestion: () => void;
}

export function useRoundQuestionPageAutoClose({
  isDevEnabled,
  isProgressHydrated,
  isNormalQuestion,
  hasSelectedQuestion,
  shouldRevealCorrectAnswer,
  shouldRevealCatCorrectAnswer,
  shouldRevealAuctionCorrectAnswer,
  onFinishQuestion
}: UseRoundQuestionPageAutoCloseParams): void {
  useAutoCloseOnCondition({
    enabled: shouldEnableNormalAutoClose({
      isDevEnabled,
      isProgressHydrated,
      isNormalQuestion,
      hasSelectedQuestion
    }),
    shouldClose: shouldRevealCorrectAnswer,
    delayMs: SPECIAL_INCORRECT_REVEAL_MS,
    onClose: onFinishQuestion
  });

  useAutoCloseOnCondition({
    enabled: shouldEnableSpecialAutoClose(isDevEnabled, isProgressHydrated),
    shouldClose: shouldRevealCatCorrectAnswer,
    delayMs: SPECIAL_INCORRECT_REVEAL_MS,
    onClose: onFinishQuestion
  });

  useAutoCloseOnCondition({
    enabled: shouldEnableSpecialAutoClose(isDevEnabled, isProgressHydrated),
    shouldClose: shouldRevealAuctionCorrectAnswer,
    delayMs: SPECIAL_INCORRECT_REVEAL_MS,
    onClose: onFinishQuestion
  });
}
