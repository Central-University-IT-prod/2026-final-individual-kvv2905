import type { FormEvent } from "react";
import type { Player } from "../../../../../entities/player/model";
import type { CatQuestionContent } from "../../../../../entities/round/model";
import type { TranslateFn } from "../../../model/core";
import type { AnswerStatus, CatStage, LocalizedText } from "../../../model/core";

export interface RoundCatQuestionSectionProps {
  tr: TranslateFn;
  chooserPlayer: Player | null;
  catQuestion: CatQuestionContent | null;
  catStage: CatStage;
  availableCatRecipients: Player[];
  catRecipient: Player | null;
  roundStakeHint: LocalizedText;
  stakeOptions: readonly number[];
  catStake: number | null;
  catAnswerValue: string;
  catAnswerError: string | null;
  catAnswerStatus: AnswerStatus;
  isDevEnabled: boolean;
  shouldRevealCatCorrectAnswer: boolean;
  onSelectCatRecipient: (playerId: string) => void;
  onSelectCatStake: (stake: number) => void;
  onCatAnswerValueChange: (value: string) => void;
  onSubmitCatAnswer: (event: FormEvent<HTMLFormElement>) => void;
}

export type CatStageSectionProps = Pick<
  RoundCatQuestionSectionProps,
  | "tr"
  | "catQuestion"
  | "catStage"
  | "availableCatRecipients"
  | "catRecipient"
  | "roundStakeHint"
  | "stakeOptions"
  | "catStake"
  | "catAnswerValue"
  | "catAnswerError"
  | "catAnswerStatus"
  | "isDevEnabled"
  | "shouldRevealCatCorrectAnswer"
  | "onSelectCatRecipient"
  | "onSelectCatStake"
  | "onCatAnswerValueChange"
  | "onSubmitCatAnswer"
>;
