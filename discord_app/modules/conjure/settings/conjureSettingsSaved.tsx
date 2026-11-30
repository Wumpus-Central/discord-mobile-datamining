// === Module 18533: conjureSettingsSaved ===

// Module 18533 (conjureSettingsSaved)
import util from "util" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14759 */;
import ConjureChatStore from "ConjureChatStore" /* 7660 */;

require = fn;
const sendUserMessage = fn(7694).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4246["08bsJL"]));
  }
}