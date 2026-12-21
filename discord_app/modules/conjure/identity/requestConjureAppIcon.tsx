// === Module 19434: requestConjureAppIcon ===

// Module 19434 (requestConjureAppIcon)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4434["hOg/Uu"]));
};