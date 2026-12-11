// === Module 12131: PlaintextFilePreviewHelpers ===

// Module 12131 (PlaintextFilePreviewHelpers)
import AttachmentConstants from "AttachmentConstants" /* 11492 */;
import size from "module_2" /* 2 */;

const PLAINTEXT_FILE_EXTENSIONS = AttachmentConstants.PLAINTEXT_FILE_EXTENSIONS;
const result = size.fileFinishedImporting("modules/messages/PlaintextFilePreviewHelpers.tsx");

export { PLAINTEXT_FILE_EXTENSIONS };
export function isPlaintextPreviewableFile(filename) {
  const parts = filename.split(".");
  return PLAINTEXT_FILE_EXTENSIONS.has(parts.slice(-1)[0]);
}
export const MARKDOWN_LANGUAGES = new Set(["markdown", "md", "mkd", "mkdown"]);