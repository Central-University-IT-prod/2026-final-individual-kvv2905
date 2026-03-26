import { Navigate, useNavigate } from "react-router-dom";
import { getFinalRoundContent, isFinalRoundAnswerCorrect } from "../../entities/round/model";
import { playGameSound, type SoundEvent } from "../../features/media/lib/game-sounds";
import { useLocaleText } from "../../features/i18n/model";
import { useFinalStore } from "../../store/final-store";
import { usePreferencesStore } from "../../store/preferences-store";
import { getActiveStoredPack, useQuestionPackStore } from "../../store/question-pack-store";
import { useSetupStore } from "../../store/setup-store";
import {
  applyFinalResults,
  buildFinalResults,
  useFinalAnswerTimerEffects,
  useFinalParticipants,
  useFinalRoundFormHandlers
} from "./model";
import { FinalStageContent } from "./ui/final-stage-content";

export function FinalRoundPage() {
  const navigate = useNavigate();
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const applyScoreDelta = useSetupStore((state) => state.applyScoreDelta);
  const language = usePreferencesStore((state) => state.language);
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const soundVolume = usePreferencesStore((state) => state.soundVolume);
  const ttsEnabled = usePreferencesStore((state) => state.ttsEnabled);
  const ttsRate = usePreferencesStore((state) => state.ttsRate);
  const ttsVoiceURI = usePreferencesStore((state) => state.ttsVoiceURI);
  const activePackData = useQuestionPackStore((state) => getActiveStoredPack(state)?.data ?? null);
  const {
    stage,
    participantIds,
    currentBetIndex,
    currentAnswerIndex,
    bets,
    answers,
    isAnswerRunning,
    answerRemainingSeconds,
    scoresApplied,
    submitBetForCurrentPlayer,
    startAnswerForCurrentPlayer,
    tickAnswerTimer,
    stopAnswerTimer,
    submitAnswerForCurrentPlayer,
    markScoresApplied
  } = useFinalStore();

  function emitSound(event: SoundEvent): void {
    if (!soundEnabled) {
      return;
    }

    playGameSound(event, soundVolume);
  }

  const { participants, currentBetPlayer, currentAnswerPlayer } = useFinalParticipants({
    participantIds,
    players,
    currentBetIndex,
    currentAnswerIndex
  });
  const finalRoundContent = getFinalRoundContent(language, activePackData?.finalRound);
  const finalResults = buildFinalResults(participants, bets, answers, activePackData?.finalRound);

  useFinalAnswerTimerEffects({
    stage,
    isAnswerRunning,
    answerRemainingSeconds,
    tickAnswerTimer,
    stopAnswerTimer,
    submitAnswerForCurrentPlayer,
    emitSound
  });

  const {
    betInput,
    betError,
    answerInput,
    answerError,
    setBetInput,
    setAnswerInput,
    onSubmitBet,
    onSubmitAnswer,
    onStartAnswer
  } = useFinalRoundFormHandlers({
    tr,
    currentBetPlayer,
    currentAnswerPlayer,
    isAnswerRunning,
    questionText: finalRoundContent.question,
    ttsEnabled,
    language,
    ttsVoiceURI,
    ttsRate,
    isAnswerCorrect: (answer) => isFinalRoundAnswerCorrect(answer, activePackData?.finalRound),
    submitBetForCurrentPlayer,
    startAnswerForCurrentPlayer,
    stopAnswerTimer,
    submitAnswerForCurrentPlayer,
    emitSound
  });

  function onApplyFinalResults(): void {
    applyFinalResults({
      scoresApplied,
      finalResults,
      applyScoreDelta,
      markScoresApplied,
      emitWinSound: () => emitSound("win"),
      navigateToResult: () => navigate("/result")
    });
  }

  if (stage === "idle") return <Navigate to="/final" replace />;

  return (
    <main className="final-round">
      <header className="final-round__header">
        <h1>{tr("Финальный раунд", "Final round")}</h1>
        <p>
          {tr("Тема финала", "Final theme")}: {finalRoundContent.theme}
        </p>
      </header>
      <FinalStageContent
        stage={stage}
        tr={tr}
        currentBetPlayer={currentBetPlayer}
        betInput={betInput}
        betError={betError}
        currentBetIndex={currentBetIndex}
        participantsCount={participants.length}
        onBetInputChange={setBetInput}
        onSubmitBet={onSubmitBet}
        currentAnswerPlayer={currentAnswerPlayer}
        isAnswerRunning={isAnswerRunning}
        answerRemainingSeconds={answerRemainingSeconds}
        questionText={finalRoundContent.question}
        answerInput={answerInput}
        answerError={answerError}
        currentAnswerIndex={currentAnswerIndex}
        onStartAnswer={onStartAnswer}
        onAnswerInputChange={setAnswerInput}
        onSubmitAnswer={onSubmitAnswer}
        theme={finalRoundContent.theme}
        correctAnswer={finalRoundContent.answer}
        results={finalResults}
        onApplyFinalResults={onApplyFinalResults}
      />
    </main>
  );
}
