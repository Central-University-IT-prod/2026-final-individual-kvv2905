import {
  findRoundTwoQuestionById,
  isRoundTwoAnswerCorrect,
  localizeRoundTwoCatQuestion,
  ROUND_TWO_CAT_STAKE_OPTIONS
} from "../../entities/round/model";
import { RoundQuestionPageTemplate } from "../../features/question/ui/round-question-page-template";
import { QUESTION_PROGRESS_KEYS } from "../../store/persist.constants";
import { getActiveStoredPack, useQuestionPackStore } from "../../store/question-pack-store";
import { useRoundTwoStore } from "../../store/round-two-store";

const ROUND_TWO_TIMER_SECONDS = 30;

export function RoundTwoQuestionPage() {
  const selectedQuestionId = useRoundTwoStore((state) => state.selectedQuestionId);
  const chooserPlayerId = useRoundTwoStore((state) => state.chooserPlayerId);
  const specialQuestionMap = useRoundTwoStore((state) => state.specialQuestionMap);
  const catQuestionMap = useRoundTwoStore((state) => state.catQuestionMap);
  const activePackData = useQuestionPackStore((state) => getActiveStoredPack(state)?.data ?? null);
  const clearSelectedQuestion = useRoundTwoStore((state) => state.clearSelectedQuestion);
  const markSelectedQuestionAsPlayed = useRoundTwoStore(
    (state) => state.markSelectedQuestionAsPlayed
  );

  return (
    <RoundQuestionPageTemplate
      timerSeconds={ROUND_TWO_TIMER_SECONDS}
      boardPath="/round/2/board"
      noQuestionMessage={{
        ru: "Сначала выберите стоимость на табло второго раунда.",
        en: "Select a value on the round two board first."
      }}
      roundStakeHint={{
        ru: "Допустимые ставки для второго раунда:",
        en: "Allowed stakes for round two:"
      }}
      persistKey={QUESTION_PROGRESS_KEYS.roundTwo}
      stakeOptions={ROUND_TWO_CAT_STAKE_OPTIONS}
      findQuestionById={(questionId, language) =>
        findRoundTwoQuestionById(questionId, language, activePackData?.roundTwoTopics)
      }
      isAnswerCorrect={isRoundTwoAnswerCorrect}
      localizeCatQuestion={(question, language) =>
        localizeRoundTwoCatQuestion(question, language, activePackData?.roundTwoCatQuestions)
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
