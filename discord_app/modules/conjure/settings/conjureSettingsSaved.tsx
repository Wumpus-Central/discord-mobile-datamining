// === Module 11011: conjureSettingsSaved ===

// Module 11011 (conjureSettingsSaved)
import util from "util" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11007 */;
import ConjureChatStore from "ConjureChatStore" /* 7877 */;

require = fn;
const sendUserMessage = fn(7936).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4434["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}