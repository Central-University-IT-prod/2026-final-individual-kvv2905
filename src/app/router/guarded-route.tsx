import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { ROUND_ONE_TOTAL_QUESTIONS, ROUND_TWO_TOTAL_QUESTIONS } from "../../entities/round/model";
import { useFinalStore } from "../../store/final-store";
import { useRoundOneStore } from "../../store/round-one-store";
import { useRoundTwoStore } from "../../store/round-two-store";
import { useSetupStore } from "../../store/setup-store";
import { getReadyStateRouteRedirect, matchesActiveQuestionRoute } from "./guarded-route.logic";
import type { GuardContext, GuardedRouteId } from "./guarded-route.types";

interface GuardedRouteProps {
  route: GuardedRouteId;
  children: ReactNode;
}

const SETUP_PATH = "/";
const PUBLIC_WHEN_SETUP_NOT_READY = new Set<GuardedRouteId>(["setup", "stats", "dev", "notFound"]);

function useGuardContext(): GuardContext {
  const setupPhase = useSetupStore((state) => state.phase);
  const players = useSetupStore((state) => state.readyPlayers);
  const roundOnePlayedCount = useRoundOneStore((state) => state.playedQuestionIds.length);
  const roundTwoPlayedCount = useRoundTwoStore((state) => state.playedQuestionIds.length);
  const roundOneSelectedQuestionId = useRoundOneStore((state) => state.selectedQuestionId);
  const roundTwoSelectedQuestionId = useRoundTwoStore((state) => state.selectedQuestionId);
  const finalStage = useFinalStore((state) => state.stage);

  const hasReadyPlayers = setupPhase === "ready" && players.length > 0;
  const isRoundOneFinished = roundOnePlayedCount >= ROUND_ONE_TOTAL_QUESTIONS;
  const isRoundTwoFinished = roundTwoPlayedCount >= ROUND_TWO_TOTAL_QUESTIONS;
  const activeQuestionPath = roundOneSelectedQuestionId
    ? "/round/1/question"
    : roundTwoSelectedQuestionId
      ? "/round/2/question"
      : null;
  const finalistsCount = players.filter((player) => player.score > 0).length;

  return {
    hasReadyPlayers,
    isRoundOneFinished,
    isRoundTwoFinished,
    roundOneSelectedQuestionId,
    roundTwoSelectedQuestionId,
    isFinalStarted: finalStage !== "idle",
    isFinalComplete: finalStage === "complete",
    canShowResultWithoutFinal: isRoundTwoFinished && finalistsCount === 0,
    activeQuestionPath
  };
}

function useGuardRedirectPath(route: GuardedRouteId): string | null {
  const context = useGuardContext();

  if (
    context.hasReadyPlayers &&
    context.activeQuestionPath &&
    !matchesActiveQuestionRoute(route, context.activeQuestionPath)
  ) {
    return context.activeQuestionPath;
  }

  if (!context.hasReadyPlayers) {
    return PUBLIC_WHEN_SETUP_NOT_READY.has(route) ? null : SETUP_PATH;
  }

  return getReadyStateRouteRedirect(route, context);
}

export function GuardedRoute({ route, children }: GuardedRouteProps) {
  const redirectPath = useGuardRedirectPath(route);

  if (redirectPath) {
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
}

export type { GuardedRouteId };
