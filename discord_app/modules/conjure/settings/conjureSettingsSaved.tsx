// === Module 18916: conjureSettingsSaved ===

// Module 18916 (conjureSettingsSaved)
import util from "util" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15039 */;
import ConjureChatStore from "ConjureChatStore" /* 7748 */;

require = fn;
const sendUserMessage = fn(7799).sendUserMessage;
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