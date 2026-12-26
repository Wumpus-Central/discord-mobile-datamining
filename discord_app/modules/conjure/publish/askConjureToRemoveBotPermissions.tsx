// === Module 19664: askConjureToRemoveBotPermissions ===

// Module 19664 (askConjureToRemoveBotPermissions)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7989 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4499.tPn7DK, obj));
};