// === Module 19039: requestConjureAppIcon ===

// Module 19039 (requestConjureAppIcon)
import util from "util" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7853 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4379["hOg/Uu"]));
};