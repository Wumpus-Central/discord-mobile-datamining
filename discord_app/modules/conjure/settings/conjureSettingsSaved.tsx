// === Module 19077: conjureSettingsSaved ===

// Module 19077 (conjureSettingsSaved)
import util from "util" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14898 */;
import ConjureChatStore from "ConjureChatStore" /* 7710 */;

require = fn;
const sendUserMessage = fn(7763).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4356["08bsJL"]));
  }
}