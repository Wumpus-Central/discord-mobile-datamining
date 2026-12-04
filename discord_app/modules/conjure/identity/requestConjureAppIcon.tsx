// === Module 19113: requestConjureAppIcon ===

// Module 19113 (requestConjureAppIcon)
import util from "util" /* 1113 */;
import _modDef4370 from "module_4370" /* 4370 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7828 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4370["hOg/Uu"]));
};