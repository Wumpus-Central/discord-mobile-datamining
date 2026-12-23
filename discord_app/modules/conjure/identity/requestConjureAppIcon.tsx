// === Module 19551: requestConjureAppIcon ===

// Module 19551 (requestConjureAppIcon)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8036 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4499["hOg/Uu"]));
};