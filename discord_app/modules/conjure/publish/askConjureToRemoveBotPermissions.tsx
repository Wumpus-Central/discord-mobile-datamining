// === Module 19259: askConjureToRemoveBotPermissions ===

// Module 19259 (askConjureToRemoveBotPermissions)
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7858 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4381.tPn7DK, obj));
};