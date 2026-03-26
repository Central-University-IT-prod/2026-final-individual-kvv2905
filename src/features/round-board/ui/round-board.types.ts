import type { Player } from "../../../entities/player/model";
import type { SpecialQuestionMap } from "../../../entities/round/model";

export interface RoundBoardQuestion {
  id: string;
  cost: number;
}

export interface RoundBoardTopic {
  id: string;
  title: string;
  questions: RoundBoardQuestion[];
}

export interface RoundBoardSummary {
  title: string;
  description: string;
  linkLabel: string;
  linkTo: string;
}

export interface RoundBoardLabels {
  playersTitle: string;
  chooserLabel: string;
  topicLabel: string;
  keyLabel: string;
  avatarAlt: string;
  noPlayersMessage: string;
  backToSetupLabel: string;
}

export interface RoundBoardPageContentProps {
  title: string;
  subtitle: string;
  headerBadgeText?: string;
  playersAriaLabel: string;
  tableAriaLabel: string;
  costHeaderPrefix: string;
  players: Player[];
  chooserPlayerId: string | null;
  topics: RoundBoardTopic[];
  playedQuestionIds: string[];
  specialQuestionMap: SpecialQuestionMap;
  isRoundFinished: boolean;
  isDevEnabled: boolean;
  labels: RoundBoardLabels;
  summary?: RoundBoardSummary;
  onOpenQuestion: (questionId: string) => void;
}
