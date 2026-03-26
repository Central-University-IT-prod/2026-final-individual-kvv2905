const CUSTOM_AVATAR_MAX_BYTES = 2 * 1024 * 1024;

type TranslateFn = (ru: string, en: string) => string;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;

      if (typeof result !== "string") {
        reject(new Error("Failed to read file as text."));
        return;
      }

      resolve(result);
    };
    reader.onerror = () => reject(new Error("Failed to load image file."));
    reader.readAsDataURL(file);
  });
}

export async function readCustomAvatar(file: File, tr: TranslateFn): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error(tr("Нужен файл изображения.", "Only image files are allowed."));
  }

  if (file.size > CUSTOM_AVATAR_MAX_BYTES) {
    throw new Error(
      tr("Файл слишком большой (максимум 2 MB).", "Image is too large (maximum 2 MB).")
    );
  }

  try {
    return await readFileAsDataUrl(file);
  } catch {
    throw new Error(tr("Не удалось прочитать файл изображения.", "Could not read the image file."));
  }
}
