import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  getRoundTwoCatQuestions,
  getRoundTwoTopics,
  ROUND_TWO_TOTAL_QUESTIONS
} from "../../entities/round/model";
import { useLocaleText } from "../../features/i18n/model";
import { playGameSound } from "../../features/media/lib/game-sounds";
import { RoundBoardPageContent } from "../../features/round-board";
import { useDevStore } from "../../store/dev-store";
import { usePreferencesStore } from "../../store/preferences-store";
import { getActiveStoredPack, useQuestionPackStore } from "../../store/question-pack-store";
import { useRoundTwoStore } from "../../store/round-two-store";
import { useSetupStore } from "../../store/setup-store";

export function RoundTwoBoardPage() {
  const navigate = useNavigate();
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const isDevEnabled = useDevStore((state) => state.isEnabled);
  const language = usePreferencesStore((state) => state.language);
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const soundVolume = usePreferencesStore((state) => state.soundVolume);
  const activePackData = useQuestionPackStore((state) => getActiveStoredPack(state)?.data ?? null);
  const playedQuestionIds = useRoundTwoStore((state) => state.playedQuestionIds);
  const chooserPlayerId = useRoundTwoStore((state) => state.chooserPlayerId);
  const specialQuestionMap = useRoundTwoStore((state) => state.specialQuestionMap);
  const initializeRoundTwo = useRoundTwoStore((state) => state.initializeRoundTwo);
  const initializeSpecialQuestions = useRoundTwoStore((state) => state.initializeSpecialQuestions);
  const selectQuestion = useRoundTwoStore((state) => state.selectQuestion);
  const topics = useMemo(
    () => getRoundTwoTopics(language, activePackData?.roundTwoTopics),
    [activePackData?.roundTwoTopics, language]
  );
  const catQuestionPool = useMemo(
    () => getRoundTwoCatQuestions("en", activePackData?.roundTwoCatQuestions),
    [activePackData?.roundTwoCatQuestions]
  );
  const questionIds = useMemo(
    () => topics.flatMap((topic) => topic.questions.map((question) => question.id)),
    [topics]
  );
  const initialChooserPlayer = useMemo(() => {
    if (players.length === 0) {
      return null;
    }

    return [...players].sort((leftPlayer, rightPlayer) => leftPlayer.score - rightPlayer.score)[0];
  }, [players]);
  const isRoundFinished = playedQuestionIds.length >= ROUND_TWO_TOTAL_QUESTIONS;

  useEffect(() => {
    if (!initialChooserPlayer) {
      return;
    }

    initializeRoundTwo(initialChooserPlayer.id);
  }, [initialChooserPlayer, initializeRoundTwo]);

  useEffect(() => {
    initializeSpecialQuestions(questionIds, catQuestionPool);
  }, [catQuestionPool, initializeSpecialQuestions, questionIds]);

  function onOpenQuestion(questionId: string): void {
    if (players.length === 0 || isRoundFinished) {
      return;
    }

    if (soundEnabled) {
      playGameSound("question-open", soundVolume);
    }

    selectQuestion(questionId);
    navigate("/round/2/question");
  }

  return (
    <RoundBoardPageContent
      title={tr("Раунд 2", "Round 2")}
      subtitle={tr("Стоимость вопросов от 200 до 1000", "Question values from 200 to 1000")}
      playersAriaLabel={tr("Игроки второго раунда", "Round two players")}
      tableAriaLabel={tr("Табло второго раунда", "Round two board")}
      costHeaderPrefix="round-two-cost"
      players={players}
      chooserPlayerId={chooserPlayerId}
      topics={topics}
      playedQuestionIds={playedQuestionIds}
      specialQuestionMap={specialQuestionMap}
      isRoundFinished={isRoundFinished}
      isDevEnabled={isDevEnabled}
      labels={{
        playersTitle: tr("Игроки", "Players"),
        chooserLabel: tr("Выбирает вопрос", "Question chooser"),
        topicLabel: tr("Тема", "Topic"),
        keyLabel: tr("клавиша", "key"),
        avatarAlt: tr("Аватар игрока", "Player avatar"),
        noPlayersMessage: tr("Игроки не подготовлены.", "Players are not configured."),
        backToSetupLabel: tr("Вернуться к подготовке", "Back to setup")
      }}
      summary={{
        title: tr("Раунд 2 завершён", "Round 2 is finished"),
        description: tr(
          "Все вопросы второго раунда сыграны.",
          "All second round questions are played."
        ),
        linkLabel: tr("Открыть итоги второго раунда", "Open second round summary"),
        linkTo: "/round/2/summary"
      }}
      onOpenQuestion={onOpenQuestion}
    />
  );
}
