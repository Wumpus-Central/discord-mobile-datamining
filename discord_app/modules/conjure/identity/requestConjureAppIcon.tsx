// === Module 18885: requestConjureAppIcon ===

// Module 18885 (requestConjureAppIcon)
import util from "util" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7799 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4338["hOg/Uu"]));
};