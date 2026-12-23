// discord_app/modules/conjure/settings/conjureSettingsSaved.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4497 from "../intl/ConjureUntranslated.messages.js";
import conjureSettingsConnection from "conjureSettingsConnection.tsx";
import ConjureChatStore from "../chat/ConjureChatStore.tsx";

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
