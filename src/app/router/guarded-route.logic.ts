import type { GuardContext, GuardedRouteId } from "./guarded-route.types";

const ROUND_ONE_BLOCKED_PATH = "/round/1/board";
const ROUND_TWO_BLOCKED_PATH = "/round/2/board";
const FINAL_ENTRY_PATH = "/final";

const ROUND_ONE_FINISH_REQUIRED_ROUTES = new Set<GuardedRouteId>([
  "roundOneSummary",
  "roundTwoBoard"
]);
const ROUND_TWO_PROGRESS_ROUTES = new Set<GuardedRouteId>([
  "roundTwoQuestion",
  "roundTwoSummary",
  "finalEntry"
]);
const POST_ROUND_TWO_ROUTES = new Set<GuardedRouteId>(["finalPlay", "result"]);

export function matchesActiveQuestionRoute(
  route: GuardedRouteId,
  activeQuestionPath: string
): boolean {
  return (
    (activeQuestionPath === "/round/1/question" && route === "roundOneQuestion") ||
    (activeQuestionPath === "/round/2/question" && route === "roundTwoQuestion")
  );
}

function getRoundTwoRouteRedirect(route: GuardedRouteId, context: GuardContext): string | null {
  if (!context.isRoundOneFinished) {
    return ROUND_ONE_BLOCKED_PATH;
  }

  if (route === "roundTwoQuestion") {
    return context.roundTwoSelectedQuestionId ? null : ROUND_TWO_BLOCKED_PATH;
  }

  if (route === "roundTwoSummary" || route === "finalEntry") {
    return context.isRoundTwoFinished ? null : ROUND_TWO_BLOCKED_PATH;
  }

  return null;
}

function getPostRoundTwoRouteRedirect(route: GuardedRouteId, context: GuardContext): string | null {
  if (!context.isRoundOneFinished) {
    return ROUND_ONE_BLOCKED_PATH;
  }

  if (!context.isRoundTwoFinished) {
    return ROUND_TWO_BLOCKED_PATH;
  }

  if (route === "finalPlay") {
    return context.isFinalStarted ? null : FINAL_ENTRY_PATH;
  }

  if (route === "result") {
    return context.isFinalComplete || context.canShowResultWithoutFinal ? null : FINAL_ENTRY_PATH;
  }

  return null;
}

export function getReadyStateRouteRedirect(
  route: GuardedRouteId,
  context: GuardContext
): string | null {
  if (route === "roundOneQuestion") {
    return context.roundOneSelectedQuestionId ? null : ROUND_ONE_BLOCKED_PATH;
  }

  if (ROUND_ONE_FINISH_REQUIRED_ROUTES.has(route)) {
    return context.isRoundOneFinished ? null : ROUND_ONE_BLOCKED_PATH;
  }

  if (ROUND_TWO_PROGRESS_ROUTES.has(route)) {
    return getRoundTwoRouteRedirect(route, context);
  }

  if (POST_ROUND_TWO_ROUTES.has(route)) {
    return getPostRoundTwoRouteRedirect(route, context);
  }

  return null;
}
