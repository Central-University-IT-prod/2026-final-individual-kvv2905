import { useCallback } from "react";
import type { NavigateFunction } from "react-router-dom";
import type { SoundEvent } from "../../../media/lib/game-sounds";
import { clearQuestionProgress } from "../state";
import { resolveNextChooserPlayerId } from "./use-round-question-page-resolvers";

interface UseRoundQuestionPageActionsParams {
  boardPath: string;
  persistKey: string;
  clearSelectedQuestion: () => void;
  markSelectedQuestionAsPlayed: (nextChooserPlayerId?: string) => void;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
  catRecipientId: string | null;
  auctionHighestBidPlayerId: string | null;
  lastAnswerStatus: "idle" | "correct" | "incorrect";
  activeResponderId: string | null;
  emitSound: (event: SoundEvent) => void;
  navigate: NavigateFunction;
}

interface RoundQuestionPageActions {
  onCancelQuestion: () => void;
  onFinishQuestion: (nextChooserPlayerId?: string) => void;
}

export function useRoundQuestionPageActions({
  boardPath,
  persistKey,
  clearSelectedQuestion,
  markSelectedQuestionAsPlayed,
  isCatQuestion,
  isAuctionQuestion,
  catRecipientId,
  auctionHighestBidPlayerId,
  lastAnswerStatus,
  activeResponderId,
  emitSound,
  navigate
}: UseRoundQuestionPageActionsParams): RoundQuestionPageActions {
  const onCancelQuestion = useCallback((): void => {
    emitSound("question-close");
    clearQuestionProgress(persistKey);
    clearSelectedQuestion();
    navigate(boardPath);
  }, [boardPath, clearSelectedQuestion, emitSound, navigate, persistKey]);

  const onFinishQuestion = useCallback(
    (nextChooserPlayerId?: string): void => {
      const resolvedChooserPlayerId = resolveNextChooserPlayerId({
        isCatQuestion,
        isAuctionQuestion,
        nextChooserPlayerId,
        catRecipientId,
        auctionHighestBidPlayerId,
        lastAnswerStatus,
        activeResponderId
      });

      emitSound("question-close");
      clearQuestionProgress(persistKey);
      markSelectedQuestionAsPlayed(resolvedChooserPlayerId);
      navigate(boardPath);
    },
    [
      activeResponderId,
      auctionHighestBidPlayerId,
      boardPath,
      catRecipientId,
      emitSound,
      isAuctionQuestion,
      isCatQuestion,
      lastAnswerStatus,
      markSelectedQuestionAsPlayed,
      navigate,
      persistKey
    ]
  );

  return {
    onCancelQuestion,
    onFinishQuestion
  };
}
