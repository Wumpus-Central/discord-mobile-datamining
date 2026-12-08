// === Module 18943: requestConjureAppIcon ===

// Module 18943 (requestConjureAppIcon)
import util from "util" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7804 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4340["hOg/Uu"]));
};