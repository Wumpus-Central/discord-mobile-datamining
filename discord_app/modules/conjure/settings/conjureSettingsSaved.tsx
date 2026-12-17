// === Module 19339: conjureSettingsSaved ===

// Module 19339 (conjureSettingsSaved)
import util from "util" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15331 */;
import ConjureChatStore from "ConjureChatStore" /* 7892 */;

require = fn;
const sendUserMessage = fn(7950).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4454["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}