import { useMemo } from "react";
import type { Player } from "../../../../entities/player/model";
import type {
  CatQuestionAssignmentMap,
  CatQuestionContent
} from "../../../../entities/round/model";
import type { AppLanguage } from "../../../../store/preferences-store";
import type { RoundQuestionPageTemplateProps } from "../core";
import { resolveAvailableCatRecipients } from "./use-round-question-page-resolvers";

interface UseRoundQuestionPageParticipantsParams {
  players: Player[];
  chooserPlayerId: string | null;
  selectedQuestionId: string | null;
  catQuestionMap: CatQuestionAssignmentMap;
  localizeCatQuestion: RoundQuestionPageTemplateProps["localizeCatQuestion"];
  language: AppLanguage;
  activeResponderId: string | null;
  catRecipientId: string | null;
  auctionTurnIndex: number;
  auctionHighestBidPlayerId: string | null;
}

interface RoundQuestionPageParticipantsData {
  chooserPlayer: Player | null;
  catQuestion: CatQuestionContent | null;
  activeResponder: Player | null;
  catRecipient: Player | null;
  auctionTurnPlayer: Player | null;
  auctionResponder: Player | null;
  availableCatRecipients: Player[];
}

function getPlayerById(players: Player[], playerId: string | null): Player | null {
  if (!playerId) {
    return null;
  }

  return players.find((player) => player.id === playerId) ?? null;
}

export function useRoundQuestionPageParticipants({
  players,
  chooserPlayerId,
  selectedQuestionId,
  catQuestionMap,
  localizeCatQuestion,
  language,
  activeResponderId,
  catRecipientId,
  auctionTurnIndex,
  auctionHighestBidPlayerId
}: UseRoundQuestionPageParticipantsParams): RoundQuestionPageParticipantsData {
  const chooserPlayer = getPlayerById(players, chooserPlayerId);
  const storedCatQuestion = selectedQuestionId
    ? (catQuestionMap[selectedQuestionId] ?? null)
    : null;
  const catQuestion = useMemo(
    () => localizeCatQuestion(storedCatQuestion, language),
    [language, localizeCatQuestion, storedCatQuestion]
  );
  const activeResponder = useMemo(
    () => getPlayerById(players, activeResponderId),
    [players, activeResponderId]
  );
  const catRecipient = useMemo(
    () => getPlayerById(players, catRecipientId),
    [players, catRecipientId]
  );
  const auctionTurnPlayer = players[auctionTurnIndex] ?? null;
  const auctionResponder = useMemo(
    () => getPlayerById(players, auctionHighestBidPlayerId),
    [players, auctionHighestBidPlayerId]
  );

  const availableCatRecipients = useMemo(
    () => resolveAvailableCatRecipients(players, chooserPlayerId),
    [chooserPlayerId, players]
  );

  return {
    chooserPlayer,
    catQuestion,
    activeResponder,
    catRecipient,
    auctionTurnPlayer,
    auctionResponder,
    availableCatRecipients
  };
}
