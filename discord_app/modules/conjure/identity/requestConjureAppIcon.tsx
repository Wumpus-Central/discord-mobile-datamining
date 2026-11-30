// === Module 18497: requestConjureAppIcon ===

// Module 18497 (requestConjureAppIcon)
import util from "util" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7694 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4246["hOg/Uu"]));
};