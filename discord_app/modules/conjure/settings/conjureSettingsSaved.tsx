// === Module 19098: conjureSettingsSaved ===

// Module 19098 (conjureSettingsSaved)
import util from "util" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15180 */;
import ConjureChatStore from "ConjureChatStore" /* 7806 */;

require = fn;
const sendUserMessage = fn(7858).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4381["08bsJL"]));
  }
}