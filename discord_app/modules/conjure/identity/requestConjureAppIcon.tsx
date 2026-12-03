// === Module 18664: requestConjureAppIcon ===

// Module 18664 (requestConjureAppIcon)
import util from "util" /* 1112 */;
import _modDef4353 from "module_4353" /* 4353 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7758 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4353["hOg/Uu"]));
};