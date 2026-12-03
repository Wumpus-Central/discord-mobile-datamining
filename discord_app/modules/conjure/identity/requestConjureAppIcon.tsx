// === Module 19045: requestConjureAppIcon ===

// Module 19045 (requestConjureAppIcon)
import util from "util" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7763 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4356["hOg/Uu"]));
};