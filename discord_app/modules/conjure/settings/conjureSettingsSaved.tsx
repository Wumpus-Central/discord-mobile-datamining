// === Module 18974: conjureSettingsSaved ===

// Module 18974 (conjureSettingsSaved)
import util from "util" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15096 */;
import ConjureChatStore from "ConjureChatStore" /* 7753 */;

require = fn;
const sendUserMessage = fn(7804).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4340["08bsJL"]));
  }
}