import {
  findRoundOneQuestionById,
  isRoundOneAnswerCorrect,
  localizeRoundOneCatQuestion,
  ROUND_ONE_CAT_STAKE_OPTIONS
} from "../../entities/round/model";
import { RoundQuestionPageTemplate } from "../../features/question/ui/round-question-page-template";
import { QUESTION_PROGRESS_KEYS } from "../../store/persist.constants";
import { getActiveStoredPack, useQuestionPackStore } from "../../store/question-pack-store";
import { useRoundOneStore } from "../../store/round-one-store";

const ROUND_ONE_TIMER_SECONDS = 30;

export function RoundOneQuestionPage() {
  const selectedQuestionId = useRoundOneStore((state) => state.selectedQuestionId);
  const chooserPlayerId = useRoundOneStore((state) => state.chooserPlayerId);
  const specialQuestionMap = useRoundOneStore((state) => state.specialQuestionMap);
  const catQuestionMap = useRoundOneStore((state) => state.catQuestionMap);
  const activePackData = useQuestionPackStore((state) => getActiveStoredPack(state)?.data ?? null);
  const clearSelectedQuestion = useRoundOneStore((state) => state.clearSelectedQuestion);
  const markSelectedQuestionAsPlayed = useRoundOneStore(
    (state) => state.markSelectedQuestionAsPlayed
  );

  return (
    <RoundQuestionPageTemplate
      timerSeconds={ROUND_ONE_TIMER_SECONDS}
      boardPath="/round/1/board"
      noQuestionMessage={{
        ru: "Сначала выберите стоимость на табло.",
        en: "Select a value on the board first."
      }}
      roundStakeHint={{
        ru: "Допустимые ставки для первого раунда:",
        en: "Allowed stakes for round one:"
      }}
      persistKey={QUESTION_PROGRESS_KEYS.roundOne}
      stakeOptions={ROUND_ONE_CAT_STAKE_OPTIONS}
      findQuestionById={(questionId, language) =>
        findRoundOneQuestionById(questionId, language, activePackData?.roundOneTopics)
      }
      isAnswerCorrect={isRoundOneAnswerCorrect}
      localizeCatQuestion={(question, language) =>
        localizeRoundOneCatQuestion(question, language, activePackData?.roundOneCatQuestions)
      }
      selectedQuestionId={selectedQuestionId}
      chooserPlayerId={chooserPlayerId}
      specialQuestionMap={specialQuestionMap}
      catQuestionMap={catQuestionMap}
      clearSelectedQuestion={clearSelectedQuestion}
      markSelectedQuestionAsPlayed={markSelectedQuestionAsPlayed}
    />
  );
}
