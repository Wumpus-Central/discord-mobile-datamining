// === Module 19469: requestConjureAppIcon ===

// Module 19469 (requestConjureAppIcon)
import util from "util" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7964 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4462["hOg/Uu"]));
};