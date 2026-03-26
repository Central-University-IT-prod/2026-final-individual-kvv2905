import type { TranslateFn } from "../../model/core";

interface RoundQuestionHeaderProps {
  tr: TranslateFn;
  title: string;
  cost: number;
  isCatQuestion: boolean;
  isAuctionQuestion: boolean;
}

export function RoundQuestionHeader({
  tr,
  title,
  cost,
  isCatQuestion,
  isAuctionQuestion
}: RoundQuestionHeaderProps) {
  return (
    <header className="round-question__header">
      <h1>{title}</h1>
      <p>
        {tr("Стоимость", "Value")}: {cost}
      </p>
      {isCatQuestion && (
        <p className="round-question__special-badge">
          {tr("Спецвопрос: Кот в мешке", "Special: Cat in the bag")}
        </p>
      )}
      {isAuctionQuestion && (
        <p className="round-question__special-badge">
          {tr("Спецвопрос: Аукцион", "Special: Auction")}
        </p>
      )}
    </header>
  );
}
