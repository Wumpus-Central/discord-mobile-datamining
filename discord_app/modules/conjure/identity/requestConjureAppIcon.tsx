// === Module 19387: requestConjureAppIcon ===

// Module 19387 (requestConjureAppIcon)
import util from "util" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7950 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4454["hOg/Uu"]));
};