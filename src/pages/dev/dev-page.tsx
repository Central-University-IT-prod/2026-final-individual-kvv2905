import { FormEvent, useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { getRoundOneTopics, getRoundTwoTopics } from "../../entities/round/model";
import { useLocaleText } from "../../features/i18n/model";
import { useDevStore } from "../../store/dev-store";
import { useFinalStore } from "../../store/final-store";
import { getActiveStoredPack, useQuestionPackStore } from "../../store/question-pack-store";
import { useRoundOneStore } from "../../store/round-one-store";
import { useRoundTwoStore } from "../../store/round-two-store";
import { useSetupStore } from "../../store/setup-store";
import { DevPageHeader } from "./ui/dev-page-header";
import { DevQuickControlsSection } from "./ui/dev-quick-controls-section";
import { DevScoreEditor } from "./ui/dev-score-editor";
import { DevSpecialMapSection } from "./ui/dev-special-map-section";

export function DevPage() {
  const navigate = useNavigate();
  const { language, tr } = useLocaleText();
  const isEnabled = useDevStore((state) => state.isEnabled);
  const setEnabled = useDevStore((state) => state.setEnabled);
  const players = useSetupStore((state) => state.readyPlayers);
  const applyScoreDelta = useSetupStore((state) => state.applyScoreDelta);
  const resetFinal = useFinalStore((state) => state.resetFinal);
  const roundOneSpecialMap = useRoundOneStore((state) => state.specialQuestionMap);
  const roundOnePlayedQuestionIds = useRoundOneStore((state) => state.playedQuestionIds);
  const setRoundOneQuestionPlayed = useRoundOneStore((state) => state.setQuestionPlayed);
  const clearRoundOneSelectedQuestion = useRoundOneStore((state) => state.clearSelectedQuestion);
  const roundTwoSpecialMap = useRoundTwoStore((state) => state.specialQuestionMap);
  const roundTwoPlayedQuestionIds = useRoundTwoStore((state) => state.playedQuestionIds);
  const setRoundTwoQuestionPlayed = useRoundTwoStore((state) => state.setQuestionPlayed);
  const clearRoundTwoSelectedQuestion = useRoundTwoStore((state) => state.clearSelectedQuestion);
  const initializeRoundTwo = useRoundTwoStore((state) => state.initializeRoundTwo);
  const activePackData = useQuestionPackStore((state) => getActiveStoredPack(state)?.data ?? null);
  const roundOneTopics = useMemo(
    () => getRoundOneTopics(language, activePackData?.roundOneTopics),
    [activePackData?.roundOneTopics, language]
  );
  const roundTwoTopics = useMemo(
    () => getRoundTwoTopics(language, activePackData?.roundTwoTopics),
    [activePackData?.roundTwoTopics, language]
  );
  const roundOneQuestionIds = useMemo(
    () => roundOneTopics.flatMap((topic) => topic.questions.map((question) => question.id)),
    [roundOneTopics]
  );
  const roundTwoQuestionIds = useMemo(
    () => roundTwoTopics.flatMap((topic) => topic.questions.map((question) => question.id)),
    [roundTwoTopics]
  );
  const [draftScores, setDraftScores] = useState<Record<string, string>>(
    Object.fromEntries(players.map((player) => [player.id, player.score.toString()]))
  );
  const playersById = useMemo(
    () => Object.fromEntries(players.map((player) => [player.id, player])),
    [players]
  );

  useEffect(() => {
    setDraftScores(
      Object.fromEntries(players.map((player) => [player.id, player.score.toString()]))
    );
  }, [players]);

  const defaultRoundTwoChooserPlayerId = useMemo(() => {
    if (players.length === 0) {
      return null;
    }

    return [...players].sort((leftPlayer, rightPlayer) => leftPlayer.score - rightPlayer.score)[0]
      ?.id;
  }, [players]);

  if (!isEnabled) {
    return <Navigate to="/" replace />;
  }

  function setPlayerScore(playerId: string): void {
    const player = playersById[playerId];

    if (!player) {
      return;
    }

    const nextScore = Number.parseInt(draftScores[playerId] ?? "", 10);

    if (Number.isNaN(nextScore)) {
      return;
    }

    applyScoreDelta(playerId, nextScore - player.score);
  }

  function onSubmitScore(event: FormEvent<HTMLFormElement>, playerId: string): void {
    event.preventDefault();
    setPlayerScore(playerId);
  }

  function markRoundOneFinishedForDevSkip(): void {
    clearRoundOneSelectedQuestion();

    for (const questionId of roundOneQuestionIds) {
      setRoundOneQuestionPlayed(questionId, true);
    }
  }

  function markRoundTwoFinishedForDevSkip(): void {
    clearRoundTwoSelectedQuestion();

    for (const questionId of roundTwoQuestionIds) {
      setRoundTwoQuestionPlayed(questionId, true);
    }
  }

  function ensureRoundTwoInitializedForDevSkip(): void {
    if (!defaultRoundTwoChooserPlayerId) {
      return;
    }

    initializeRoundTwo(defaultRoundTwoChooserPlayerId);
  }

  function onSkipToRoundTwo(): void {
    markRoundOneFinishedForDevSkip();
    ensureRoundTwoInitializedForDevSkip();
    resetFinal();
    navigate("/round/2/board");
  }

  function onSkipToFinal(): void {
    markRoundOneFinishedForDevSkip();
    ensureRoundTwoInitializedForDevSkip();
    markRoundTwoFinishedForDevSkip();
    resetFinal();
    navigate("/final");
  }

  return (
    <main className="dev-page">
      <DevPageHeader
        tr={tr}
        canSkipRounds={players.length > 0}
        onSkipToRoundTwo={onSkipToRoundTwo}
        onSkipToFinal={onSkipToFinal}
        onDisableDevMode={() => setEnabled(false)}
      />
      <DevScoreEditor
        players={players}
        draftScores={draftScores}
        setDraftScores={setDraftScores}
        onSubmitScore={onSubmitScore}
        onApplyScoreDelta={applyScoreDelta}
        tr={tr}
      />
      <DevSpecialMapSection
        roundOneSpecialMap={roundOneSpecialMap}
        roundTwoSpecialMap={roundTwoSpecialMap}
        tr={tr}
      />
      <DevQuickControlsSection
        roundOneTopics={roundOneTopics}
        roundTwoTopics={roundTwoTopics}
        roundOnePlayedQuestionIds={roundOnePlayedQuestionIds}
        roundTwoPlayedQuestionIds={roundTwoPlayedQuestionIds}
        onSetRoundOneQuestionPlayed={setRoundOneQuestionPlayed}
        onSetRoundTwoQuestionPlayed={setRoundTwoQuestionPlayed}
        tr={tr}
      />
    </main>
  );
}
