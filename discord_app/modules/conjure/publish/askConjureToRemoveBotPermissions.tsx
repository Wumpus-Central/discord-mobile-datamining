// === Module 19430: askConjureToRemoveBotPermissions ===

// Module 19430 (askConjureToRemoveBotPermissions)
import util from "util" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7881 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7928 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4443.tPn7DK, obj));
};