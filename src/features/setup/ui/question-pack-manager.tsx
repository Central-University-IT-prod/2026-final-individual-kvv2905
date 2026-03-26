import { useRef, useState } from "react";
import { parseQuestionPackDocument } from "../../../entities/round/model";
import {
  BUILT_IN_QUESTION_PACK_ID,
  getActiveStoredPack,
  useQuestionPackStore
} from "../../../store/question-pack-store";
import { QUESTION_PROGRESS_KEYS } from "../../../store/persist.constants";
import { useRoundOneStore } from "../../../store/round-one-store";
import { useRoundTwoStore } from "../../../store/round-two-store";
import { useFinalStore } from "../../../store/final-store";
import { useLocaleText } from "../../i18n/model";
import { exportQuestionPackDocument } from "../model";
import { localizeImportError } from "../model";
import { QuestionPackList } from "./question-pack-list";

export function QuestionPackManager() {
  const { language, tr } = useLocaleText();
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const activePackId = useQuestionPackStore((state) => state.activePackId);
  const packs = useQuestionPackStore((state) => state.packs);
  const activeStoredPack = useQuestionPackStore((state) => getActiveStoredPack(state));
  const setActivePackId = useQuestionPackStore((state) => state.setActivePackId);
  const addImportedPack = useQuestionPackStore((state) => state.addImportedPack);
  const removePack = useQuestionPackStore((state) => state.removePack);
  const resetRoundOne = useRoundOneStore((state) => state.resetRoundOne);
  const resetRoundTwo = useRoundTwoStore((state) => state.resetRoundTwo);
  const resetFinal = useFinalStore((state) => state.resetFinal);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);

  function resetRoundProgress(): void {
    resetRoundOne();
    resetRoundTwo();
    resetFinal();
    localStorage.removeItem(QUESTION_PROGRESS_KEYS.roundOne);
    localStorage.removeItem(QUESTION_PROGRESS_KEYS.roundTwo);
  }

  function onSelectPack(nextPackId: string): void {
    setActivePackId(nextPackId);
    resetRoundProgress();
  }

  function onExportPack(): void {
    const fallbackPackName = tr("Базовый пакет вопросов", "Built-in question pack");
    exportQuestionPackDocument(
      activeStoredPack?.name ?? fallbackPackName,
      activeStoredPack?.data ?? null
    );
  }

  async function onImportPack(file: File | null): Promise<void> {
    if (!file) {
      return;
    }

    setImportError(null);
    setImportSuccess(null);

    const content = await file.text();
    const { document, error } = parseQuestionPackDocument(content);

    if (error || !document) {
      setImportError(
        error
          ? localizeImportError(error, language)
          : tr("Не удалось импортировать пакет.", "Could not import pack.")
      );
      return;
    }

    addImportedPack(document.name, document.data);
    resetRoundProgress();
    setImportSuccess(
      tr(
        `Пакет "${document.name}" импортирован и активирован.`,
        `Pack "${document.name}" imported and activated.`
      )
    );
  }

  function onRemovePack(packId: string, shouldResetRoundProgress: boolean): void {
    removePack(packId);

    if (shouldResetRoundProgress) {
      resetRoundProgress();
    }
  }

  return (
    <section className="setup__pack-manager" aria-label={tr("Пакеты вопросов", "Question packs")}>
      <h3 className="setup__keys-title">{tr("Пакеты вопросов", "Question packs")}</h3>
      <label className="setup__pack-control" htmlFor="question-pack-select">
        <span>{tr("Активный пакет", "Active pack")}</span>
        <select
          id="question-pack-select"
          className="setup__select"
          value={activePackId}
          onChange={(event) => onSelectPack(event.target.value)}
        >
          <option value={BUILT_IN_QUESTION_PACK_ID}>{tr("Базовый пакет", "Built-in pack")}</option>
          {packs.map((pack) => (
            <option key={pack.id} value={pack.id}>
              {pack.name}
            </option>
          ))}
        </select>
      </label>

      <div className="setup__pack-actions">
        <button
          className="setup__button setup__button--secondary"
          type="button"
          onClick={onExportPack}
        >
          {tr("Экспортировать пакет", "Export pack")}
        </button>
        <button
          className="setup__button setup__button--secondary"
          type="button"
          onClick={() => importInputRef.current?.click()}
        >
          {tr("Импортировать пакет", "Import pack")}
        </button>
        <input
          ref={importInputRef}
          id="question-pack-import"
          className="setup__pack-file-input"
          type="file"
          accept="application/json,.json"
          onChange={(event) => {
            void onImportPack(event.target.files?.[0] ?? null);
            event.target.value = "";
          }}
        />
      </div>

      <QuestionPackList
        packs={packs}
        activePackId={activePackId}
        onRemovePack={onRemovePack}
        tr={tr}
      />

      {importError && (
        <p className="setup__error" role="alert">
          {importError}
        </p>
      )}
      {importSuccess && <p className="setup__pack-success">{importSuccess}</p>}
    </section>
  );
}
