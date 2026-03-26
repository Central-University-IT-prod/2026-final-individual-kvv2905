import type { FormEvent } from "react";

interface FinalBetsSectionProps {
  tr: (ru: string, en: string) => string;
  currentBetPlayer: {
    name: string;
    score: number;
  };
  betInput: string;
  betError: string | null;
  currentBetIndex: number;
  participantsCount: number;
  onBetInputChange: (value: string) => void;
  onSubmitBet: (event: FormEvent<HTMLFormElement>) => void;
}

export function FinalBetsSection({
  tr,
  currentBetPlayer,
  betInput,
  betError,
  currentBetIndex,
  participantsCount,
  onBetInputChange,
  onSubmitBet
}: FinalBetsSectionProps) {
  return (
    <section className="final-round__card">
      <h2>{tr("Секретные ставки", "Secret bets")}</h2>
      <p className="final-round__hint">
        {tr("Ход игрока", "Current player")}: <strong>{currentBetPlayer.name}</strong>.{" "}
        {tr("Остальные игроки должны отвернуться.", "Other players should look away.")}
      </p>
      <form className="final-round__form" onSubmit={onSubmitBet}>
        <label htmlFor="final-bet-input">
          {tr("Ставка", "Bet")} ({tr("от", "from")} 1 {tr("до", "to")} {currentBetPlayer.score})
        </label>
        <input
          id="final-bet-input"
          className="final-round__input"
          type="number"
          min={1}
          max={currentBetPlayer.score}
          step={1}
          value={betInput}
          onChange={(event) => onBetInputChange(event.target.value)}
        />
        <button className="final-round__button final-round__button--primary" type="submit">
          {tr("Подтвердить ставку", "Confirm bet")}
        </button>
      </form>
      {betError && <p className="final-round__error">{betError}</p>}
      <p className="final-round__progress">
        {tr("Принято ставок", "Bets accepted")}: {currentBetIndex} {tr("из", "of")}{" "}
        {participantsCount}
      </p>
    </section>
  );
}
