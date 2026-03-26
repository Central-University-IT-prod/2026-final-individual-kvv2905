import type { Player } from "../../../../../entities/player/model";
import type { CatQuestionContent } from "../../../../../entities/round/model";
import type { TranslateFn } from "../../../model/core";
import type { LocalizedText } from "../../../model/core";

interface CatIntroSectionProps {
  tr: TranslateFn;
  chooserPlayer: Player | null;
  catQuestion: CatQuestionContent | null;
}

export function CatIntroSection({ tr, chooserPlayer, catQuestion }: CatIntroSectionProps) {
  return (
    <section className="round-question__special">
      <h2>{tr("Кот в мешке", "Cat in the bag")}</h2>
      {chooserPlayer && (
        <p>
          {tr("Кота открыл", "Cat opened by")}: <strong>{chooserPlayer.name}</strong>
        </p>
      )}
      {catQuestion && (
        <p>
          {tr("Тема", "Theme")}: <strong>{catQuestion.topic}</strong>
        </p>
      )}
    </section>
  );
}

interface CatTransferSectionProps {
  tr: TranslateFn;
  availableCatRecipients: Player[];
  onSelectCatRecipient: (playerId: string) => void;
}

export function CatTransferSection({
  tr,
  availableCatRecipients,
  onSelectCatRecipient
}: CatTransferSectionProps) {
  return (
    <section className="round-question__special">
      <h2>{tr("Кому передать вопрос?", "Who should receive the question?")}</h2>
      <div className="round-question__choice-grid">
        {availableCatRecipients.map((player) => (
          <button
            className="round-question__button"
            key={player.id}
            type="button"
            onClick={() => onSelectCatRecipient(player.id)}
          >
            {player.name}
          </button>
        ))}
      </div>
    </section>
  );
}

interface CatStakeSectionProps {
  tr: TranslateFn;
  catRecipient: Player;
  roundStakeHint: LocalizedText;
  stakeOptions: readonly number[];
  onSelectCatStake: (stake: number) => void;
}

export function CatStakeSection({
  tr,
  catRecipient,
  roundStakeHint,
  stakeOptions,
  onSelectCatStake
}: CatStakeSectionProps) {
  return (
    <section className="round-question__special">
      <h2>
        {tr("Ставка игрока", "Stake for")} {catRecipient.name}
      </h2>
      <p>{tr(roundStakeHint.ru, roundStakeHint.en)}</p>
      <div className="round-question__choice-grid">
        {stakeOptions.map((stakeOption) => (
          <button
            className="round-question__button"
            key={stakeOption}
            type="button"
            onClick={() => onSelectCatStake(stakeOption)}
          >
            {stakeOption}
          </button>
        ))}
      </div>
    </section>
  );
}

interface CatMissingContentSectionProps {
  tr: TranslateFn;
}

export function CatMissingContentSection({ tr }: CatMissingContentSectionProps) {
  return (
    <section className="round-question__special">
      <p>
        {tr(
          "Не удалось загрузить контент спецвопроса. Закройте вопрос и выберите другой.",
          "Failed to load special question content. Close this question and choose another."
        )}
      </p>
    </section>
  );
}
