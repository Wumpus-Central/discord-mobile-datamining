// discord_app/modules/conjure/publish/askConjureToRemoveBotPermissions.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4345 from "../intl/ConjureUntranslated.messages.js";
import conjureBotPermissions from "conjureBotPermissions.tsx";
import ConjureConnectionStore from "../connection/ConjureConnectionStore.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  const intl = util.intl;
  const obj = { permissions: null };
  const result = conjureBotPermissions.conjureBotPermissionNames(allowableBotPermissions);
  obj.permissions = result.join(", ");
  return sendUserMessage(arg0, intl.formatToPlainString(_modDef4345.tPn7DK, obj));
}
