// === Module 19452: askConjureToRemoveBotPermissions ===

// Module 19452 (askConjureToRemoveBotPermissions)
import util from "util" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7887 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4451.tPn7DK, obj));
};