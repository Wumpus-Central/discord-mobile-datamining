// === Module 19429: requestConjureAppCover ===

// Module 19429 (requestConjureAppCover)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppCover.tsx");

export default function requestConjureAppCover(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4434.tMXUiV));
};