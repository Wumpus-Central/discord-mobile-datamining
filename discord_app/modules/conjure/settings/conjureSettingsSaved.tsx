// === Module 11168: conjureSettingsSaved ===

// Module 11168 (conjureSettingsSaved)
import util from "util" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11164 */;
import ConjureChatStore from "ConjureChatStore" /* 7975 */;

require = fn;
const sendUserMessage = fn(8034).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4497["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}