// === Module 14670: removeCustomStatus ===

// Module 14670 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};