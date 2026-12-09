// === Module 6546: ImagePickerUtils ===

// Module 6546 (ImagePickerUtils)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/image/native/ImagePickerUtils.tsx");

export function isActionPickSupported() {
  return !MetaQuestUtils.isMetaQuest();
}
export function isImageCaptureIntentSupported() {
  return !MetaQuestUtils.isMetaQuest();
}