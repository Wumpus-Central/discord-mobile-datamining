// === Module 19420: conjureSettingsSaved ===

// Module 19420 (conjureSettingsSaved)
import util from "util" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15360 */;
import ConjureChatStore from "ConjureChatStore" /* 7905 */;

require = fn;
const sendUserMessage = fn(7964).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4462["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}