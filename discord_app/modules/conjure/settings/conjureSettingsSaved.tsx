// === Module 19236: conjureSettingsSaved ===

// Module 19236 (conjureSettingsSaved)
import util from "util" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15292 */;
import ConjureChatStore from "ConjureChatStore" /* 7877 */;

require = fn;
const sendUserMessage = fn(7934).sendUserMessage;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingsSaved.tsx");

export function settleProjectSettingsSave(arg0, incomplete) {
  let flag = incomplete.incomplete;
  ({ rebuildRequired, notifyAgent } = incomplete);
  if (flag === undefined) {
    flag = false;
  }
  if (!notifyAgent) {
    if (!ConjureChatStore.hasPendingSettingsRequest(arg0)) {
      if (rebuildRequired) {
        const projectRebuild = conjureSettingsConnection.requestProjectRebuild(arg0);
      }
    }
  }
  if (!flag) {
    const intl = util.intl;
    sendUserMessage(arg0, intl.string(_modDef4451["08bsJL"]));
  }
}