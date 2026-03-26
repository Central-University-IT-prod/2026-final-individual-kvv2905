import type { FormEvent } from "react";
import type { Player } from "../../../../../entities/player/model";
import type { TranslateFn } from "../../../model/core";
import type { AuctionBid } from "../../../model/auction-question";
import type { RoundQuestionLookup } from "../../../model/core";
import { getAuctionBidHint } from "./round-auction-question-bid-hint";

interface AuctionIntroSectionProps {
  tr: TranslateFn;
  selectedQuestion: RoundQuestionLookup;
  auctionHighestBid: AuctionBid | null;
}

export function AuctionIntroSection({
  tr,
  selectedQuestion,
  auctionHighestBid
}: AuctionIntroSectionProps) {
  return (
    <section className="round-question__special">
      <h2>{tr("Аукцион", "Auction")}</h2>
      <p>
        {tr("Номинал вопроса", "Question value")}: <strong>{selectedQuestion.question.cost}</strong>
      </p>
      {auctionHighestBid ? (
        <p>
          {tr("Текущая ставка", "Current bid")}: <strong>{auctionHighestBid.bid}</strong>
          {auctionHighestBid.isAllIn ? tr(" (ва-банк)", " (all-in)") : ""}
        </p>
      ) : (
        <p>{tr("Ставка пока не сделана.", "No bid yet.")}</p>
      )}
    </section>
  );
}

interface AuctionBiddingSectionProps {
  tr: TranslateFn;
  auctionTurnPlayer: Player | null;
  auctionMinBidForTurn: number | null;
  auctionBidValue: string;
  auctionBidError: string | null;
  onAuctionBidValueChange: (value: string) => void;
  onSubmitAuctionBid: (event: FormEvent<HTMLFormElement>) => void;
  onPassAuctionTurn: () => void;
}

export function AuctionBiddingSection({
  tr,
  auctionTurnPlayer,
  auctionMinBidForTurn,
  auctionBidValue,
  auctionBidError,
  onAuctionBidValueChange,
  onSubmitAuctionBid,
  onPassAuctionTurn
}: AuctionBiddingSectionProps) {
  const { canPlaceBid, hintText } = getAuctionBidHint({
    tr,
    auctionTurnPlayer,
    auctionMinBidForTurn
  });

  return (
    <section className="round-question__special">
      <h2>{tr("Раунд ставок", "Bidding round")}</h2>
      {auctionTurnPlayer && (
        <p>
          {tr("Ход игрока", "Current player")}: <strong>{auctionTurnPlayer.name}</strong> (
          {tr("счет", "score")}: {auctionTurnPlayer.score})
        </p>
      )}
      <p className="round-question__special-hint">{hintText}</p>

      <form className="round-question__answer-form" onSubmit={onSubmitAuctionBid}>
        <input
          className="round-question__answer-input"
          type="number"
          value={auctionBidValue}
          onChange={(event) => onAuctionBidValueChange(event.target.value)}
          placeholder={tr("Введите ставку", "Enter bid")}
          min={auctionMinBidForTurn ?? undefined}
          disabled={!canPlaceBid}
        />
        <div className="round-question__choice-grid">
          <button
            className="round-question__button round-question__button--primary"
            type="submit"
            disabled={!canPlaceBid}
          >
            {tr("Поставить", "Place bid")}
          </button>
          <button className="round-question__button" type="button" onClick={onPassAuctionTurn}>
            {tr("Пас", "Pass")}
          </button>
        </div>
      </form>

      {auctionBidError && (
        <p className="round-question__answer-error" role="alert">
          {auctionBidError}
        </p>
      )}
    </section>
  );
}

interface AuctionNoBidSectionProps {
  tr: TranslateFn;
}

export function AuctionNoBidSection({ tr }: AuctionNoBidSectionProps) {
  return (
    <section className="round-question__special">
      <p>
        {tr(
          "Ни один игрок не сделал ставку. Вопрос закрывается без изменения счета.",
          "No player placed a bid. The question closes with no score change."
        )}
      </p>
    </section>
  );
}
