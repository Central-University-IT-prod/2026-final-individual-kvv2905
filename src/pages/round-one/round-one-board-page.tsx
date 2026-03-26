import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  getRoundOneCatQuestions,
  getRoundOneTopics,
  ROUND_ONE_TOTAL_QUESTIONS
} from "../../entities/round/model";
import { useLocaleText } from "../../features/i18n/model";
import { playGameSound } from "../../features/media/lib/game-sounds";
import { RoundBoardPageContent } from "../../features/round-board";
import { useDevStore } from "../../store/dev-store";
import { usePreferencesStore } from "../../store/preferences-store";
import { getActiveStoredPack, useQuestionPackStore } from "../../store/question-pack-store";
import { useRoundOneStore } from "../../store/round-one-store";
import { useSetupStore } from "../../store/setup-store";

export function RoundOneBoardPage() {
  const navigate = useNavigate();
  const { tr } = useLocaleText();
  const players = useSetupStore((state) => state.readyPlayers);
  const isDevEnabled = useDevStore((state) => state.isEnabled);
  const language = usePreferencesStore((state) => state.language);
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const soundVolume = usePreferencesStore((state) => state.soundVolume);
  const activePackData = useQuestionPackStore((state) => getActiveStoredPack(state)?.data ?? null);
  const chooserPlayerId = useRoundOneStore((state) => state.chooserPlayerId);
  const playedQuestionIds = useRoundOneStore((state) => state.playedQuestionIds);
  const specialQuestionMap = useRoundOneStore((state) => state.specialQuestionMap);
  const initializeSpecialQuestions = useRoundOneStore((state) => state.initializeSpecialQuestions);
  const selectQuestion = useRoundOneStore((state) => state.selectQuestion);
  const topics = useMemo(
    () => getRoundOneTopics(language, activePackData?.roundOneTopics),
    [activePackData?.roundOneTopics, language]
  );
  const catQuestionPool = useMemo(
    () => getRoundOneCatQuestions("en", activePackData?.roundOneCatQuestions),
    [activePackData?.roundOneCatQuestions]
  );
  const questionIds = useMemo(
    () => topics.flatMap((topic) => topic.questions.map((question) => question.id)),
    [topics]
  );
  const isRoundFinished = playedQuestionIds.length >= ROUND_ONE_TOTAL_QUESTIONS;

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
    navigate("/round/1/question");
  }

  return (
    <RoundBoardPageContent
      title={tr("Раунд 1", "Round 1")}
      subtitle={tr("Табло первого раунда", "Round one board")}
      headerBadgeText={tr(
        "Раунд завершён: все вопросы сыграны.",
        "Round is finished: all questions were played."
      )}
      playersAriaLabel={tr("Игроки и счет", "Players and scores")}
      tableAriaLabel={tr("Табло раунда", "Round board")}
      costHeaderPrefix="round-one-cost"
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
        title: tr("Итоги раунда", "Round summary"),
        description: tr(
          "Все клетки разыграны. Можно открыть итоги раунда.",
          "All cells are played. You can open round summary."
        ),
        linkLabel: tr("Открыть итоги раунда", "Open round summary"),
        linkTo: "/round/1/summary"
      }}
      onOpenQuestion={onOpenQuestion}
    />
  );
}
