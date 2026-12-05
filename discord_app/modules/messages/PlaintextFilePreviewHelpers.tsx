// discord_app/modules/messages/PlaintextFilePreviewHelpers.tsx
import AttachmentConstants from "../../../discord_common/js/shared/shared-constants/AttachmentConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

const PLAINTEXT_FILE_EXTENSIONS = AttachmentConstants.PLAINTEXT_FILE_EXTENSIONS;
const result = size.fileFinishedImporting("modules/messages/PlaintextFilePreviewHelpers.tsx");

export { PLAINTEXT_FILE_EXTENSIONS };
export function isPlaintextPreviewableFile(filename) {
  const parts = filename.split(".");
  return PLAINTEXT_FILE_EXTENSIONS.has(parts.slice(-1)[0]);
}
export const MARKDOWN_LANGUAGES = new Set(["markdown", "md", "mkd", "mkdown"]);
