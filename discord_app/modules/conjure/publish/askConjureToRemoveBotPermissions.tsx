// === Module 19230: askConjureToRemoveBotPermissions ===

// Module 19230 (askConjureToRemoveBotPermissions)
import util from "util" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7810 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7853 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4379.tPn7DK, obj));
};