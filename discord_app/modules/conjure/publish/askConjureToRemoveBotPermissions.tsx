// === Module 19646: askConjureToRemoveBotPermissions ===

// Module 19646 (askConjureToRemoveBotPermissions)
import util from "util" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7985 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4497.tPn7DK, obj));
};