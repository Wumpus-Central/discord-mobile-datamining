// === Module 19483: askConjureToRemoveBotPermissions ===

// Module 19483 (askConjureToRemoveBotPermissions)
import util from "util" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7902 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7950 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4454.tPn7DK, obj));
};