// === Module 19533: askConjureToRemoveBotPermissions ===

// Module 19533 (askConjureToRemoveBotPermissions)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7887 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4434.tPn7DK, obj));
};