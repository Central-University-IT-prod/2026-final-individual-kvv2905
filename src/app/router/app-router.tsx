import { createBrowserRouter } from "react-router-dom";
import { GuardedRoute } from "./guarded-route";
import { DevPage } from "../../pages/dev/dev-page";
import { FinalEntryPage } from "../../pages/final/final-entry-page";
import { FinalResultPage } from "../../pages/final/final-result-page";
import { FinalRoundPage } from "../../pages/final/final-round-page";
import { NotFoundPage } from "../../pages/not-found/not-found-page";
import { RoundOneBoardPage } from "../../pages/round-one/round-one-board-page";
import { RoundOneQuestionPage } from "../../pages/round-one/round-one-question-page";
import { RoundOneSummaryPage } from "../../pages/round-one/round-one-summary-page";
import { RoundTwoBoardPage } from "../../pages/round-two/round-two-board-page";
import { RoundTwoQuestionPage } from "../../pages/round-two/round-two-question-page";
import { RoundTwoSummaryPage } from "../../pages/round-two/round-two-summary-page";
import { SetupPage } from "../../pages/setup/setup-page";
import { StatsPage } from "../../pages/stats/stats-page";

function getRouterBaseName(): string {
  const baseUrl = import.meta.env.BASE_URL ?? "/";

  if (baseUrl === "/") {
    return "/";
  }

  return baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
}

export const appRouter = createBrowserRouter(
  [
    {
      path: "/",
      element: (
        <GuardedRoute route="setup">
          <SetupPage />
        </GuardedRoute>
      )
    },
    {
      path: "/round/1/board",
      element: (
        <GuardedRoute route="roundOneBoard">
          <RoundOneBoardPage />
        </GuardedRoute>
      )
    },
    {
      path: "/round/1/question",
      element: (
        <GuardedRoute route="roundOneQuestion">
          <RoundOneQuestionPage />
        </GuardedRoute>
      )
    },
    {
      path: "/round/1/summary",
      element: (
        <GuardedRoute route="roundOneSummary">
          <RoundOneSummaryPage />
        </GuardedRoute>
      )
    },
    {
      path: "/round/2/board",
      element: (
        <GuardedRoute route="roundTwoBoard">
          <RoundTwoBoardPage />
        </GuardedRoute>
      )
    },
    {
      path: "/round/2/question",
      element: (
        <GuardedRoute route="roundTwoQuestion">
          <RoundTwoQuestionPage />
        </GuardedRoute>
      )
    },
    {
      path: "/round/2/summary",
      element: (
        <GuardedRoute route="roundTwoSummary">
          <RoundTwoSummaryPage />
        </GuardedRoute>
      )
    },
    {
      path: "/final",
      element: (
        <GuardedRoute route="finalEntry">
          <FinalEntryPage />
        </GuardedRoute>
      )
    },
    {
      path: "/final/play",
      element: (
        <GuardedRoute route="finalPlay">
          <FinalRoundPage />
        </GuardedRoute>
      )
    },
    {
      path: "/result",
      element: (
        <GuardedRoute route="result">
          <FinalResultPage />
        </GuardedRoute>
      )
    },
    {
      path: "/stats",
      element: (
        <GuardedRoute route="stats">
          <StatsPage />
        </GuardedRoute>
      )
    },
    {
      path: "/dev",
      element: (
        <GuardedRoute route="dev">
          <DevPage />
        </GuardedRoute>
      )
    },
    {
      path: "*",
      element: (
        <GuardedRoute route="notFound">
          <NotFoundPage />
        </GuardedRoute>
      )
    }
  ],
  {
    basename: getRouterBaseName()
  }
);
