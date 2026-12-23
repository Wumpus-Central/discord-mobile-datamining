// === Module 11170: conjureSettingsSaved ===

// Module 11170 (conjureSettingsSaved)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11166 */;
import ConjureChatStore from "ConjureChatStore" /* 7977 */;

require = fn;
const sendUserMessage = fn(8036).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4499["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}