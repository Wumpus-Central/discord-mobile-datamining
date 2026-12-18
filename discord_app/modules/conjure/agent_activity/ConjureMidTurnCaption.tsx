// discord_app/modules/conjure/agent_activity/ConjureMidTurnCaption.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4462 from "../intl/ConjureUntranslated.messages.js";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureMidTurnCaption.tsx");

export function midTurnCaption(acknowledges) {
  if ("steered" === acknowledges) {
    const intl4 = util.intl;
    return intl4.string(_modDef4462.Mv5OmK);
  } else if ("queued" === acknowledges) {
    const intl3 = util.intl;
    return intl3.string(_modDef4462["Po/2mi"]);
  } else if ("restarting" === acknowledges) {
    const intl2 = util.intl;
    return intl2.string(_modDef4462.Vj0woh);
  } else {
    const intl = util.intl;
    return intl.string(_modDef4462.gY3L8p);
  }
}
