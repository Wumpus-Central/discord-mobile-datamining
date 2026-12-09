// === Module 19183: askConjureToRemoveBotPermissions ===

// Module 19183 (askConjureToRemoveBotPermissions)
import util from "util" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7776 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7819 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4345.tPn7DK, obj));
};