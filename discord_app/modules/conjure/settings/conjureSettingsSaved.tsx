// === Module 18961: conjureSettingsSaved ===

// Module 18961 (conjureSettingsSaved)
import util from "util" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15083 */;
import ConjureChatStore from "ConjureChatStore" /* 7749 */;

require = fn;
const sendUserMessage = fn(7800).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4338["08bsJL"]));
  }
}