// === Module 19331: requestConjureAppIcon ===

// Module 19331 (requestConjureAppIcon)
import util from "util" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7928 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4443["hOg/Uu"]));
};