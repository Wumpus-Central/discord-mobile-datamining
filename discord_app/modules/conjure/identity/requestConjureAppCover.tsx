// === Module 19550: requestConjureAppCover ===

// Module 19550 (requestConjureAppCover)
import util from "util" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppCover.tsx");

export default function requestConjureAppCover(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4497.tMXUiV));
};