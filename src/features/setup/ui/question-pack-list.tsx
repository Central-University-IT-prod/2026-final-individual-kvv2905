import type { StoredQuestionPack } from "../../../store/question-pack-store";

interface QuestionPackListProps {
  packs: StoredQuestionPack[];
  activePackId: string;
  onRemovePack: (packId: string, shouldResetRoundProgress: boolean) => void;
  tr: (ru: string, en: string) => string;
}

export function QuestionPackList({ packs, activePackId, onRemovePack, tr }: QuestionPackListProps) {
  if (packs.length === 0) {
    return null;
  }

  return (
    <ul className="setup__pack-list">
      {packs.map((pack) => (
        <li className="setup__pack-item" key={pack.id}>
          <span>{pack.name}</span>
          <button
            className="setup__button setup__button--danger"
            type="button"
            onClick={() => onRemovePack(pack.id, activePackId === pack.id)}
          >
            {tr("Удалить", "Delete")}
          </button>
        </li>
      ))}
    </ul>
  );
}
