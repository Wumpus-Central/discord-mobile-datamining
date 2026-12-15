// === Module 19220: conjureSettingsSaved ===

// Module 19220 (conjureSettingsSaved)
import util from "util" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15279 */;
import ConjureChatStore from "ConjureChatStore" /* 7871 */;

require = fn;
const sendUserMessage = fn(7928).sendUserMessage;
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
    sendUserMessage(arg0, intl.string(_modDef4443["08bsJL"]));
  }
}