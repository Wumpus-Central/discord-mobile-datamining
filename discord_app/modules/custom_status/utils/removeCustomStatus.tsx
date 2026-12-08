// === Module 14723: removeCustomStatus ===

// Module 14723 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14721 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};