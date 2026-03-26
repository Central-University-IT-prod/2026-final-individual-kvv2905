import {
  QUESTION_PACK_SCHEMA_VERSION,
  createBuiltInQuestionPackData,
  type QuestionPackData
} from "../../../entities/round/model";

function slugifyFileName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function exportQuestionPackDocument(
  name: string | null,
  data: QuestionPackData | null
): void {
  const packName = name ?? "Built-in question pack";
  const packData = data ?? createBuiltInQuestionPackData();
  const exportDocument = {
    schemaVersion: QUESTION_PACK_SCHEMA_VERSION,
    name: packName,
    data: packData
  };
  const blob = new Blob([JSON.stringify(exportDocument, null, 2)], {
    type: "application/json"
  });
  const blobUrl = URL.createObjectURL(blob);
  const fileNameSlug = slugifyFileName(packName);
  const downloadName = fileNameSlug.length > 0 ? `${fileNameSlug}.json` : "question-pack.json";
  const link = document.createElement("a");

  link.href = blobUrl;
  link.download = downloadName;
  link.click();
  URL.revokeObjectURL(blobUrl);
}
