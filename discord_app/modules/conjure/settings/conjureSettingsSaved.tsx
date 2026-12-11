// === Module 19071: conjureSettingsSaved ===

// Module 19071 (conjureSettingsSaved)
import util from "util" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15165 */;
import ConjureChatStore from "ConjureChatStore" /* 7801 */;

require = fn;
const sendUserMessage = fn(7853).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4379["08bsJL"]));
  }
}