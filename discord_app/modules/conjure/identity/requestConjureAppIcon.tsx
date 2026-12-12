// === Module 19107: requestConjureAppIcon ===

// Module 19107 (requestConjureAppIcon)
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7863 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = util.intl;
  return sendUserMessage(arg0, intl.string(_modDef4381["hOg/Uu"]));
};