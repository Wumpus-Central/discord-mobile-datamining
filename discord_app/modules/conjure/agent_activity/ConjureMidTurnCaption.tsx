// === Module 18794: ConjureMidTurnCaption ===

// Module 18794 (ConjureMidTurnCaption)
import util from "util" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureMidTurnCaption.tsx");

export function midTurnCaption(acknowledges) {
  if ("steered" === acknowledges) {
    const intl4 = util.intl;
    return intl4.string(_modDef4246.Mv5OmK);
  } else if ("queued" === acknowledges) {
    const intl3 = util.intl;
    return intl3.string(_modDef4246["Po/2mi"]);
  } else if ("restarting" === acknowledges) {
    const intl2 = util.intl;
    return intl2.string(_modDef4246.Vj0woh);
  } else {
    const intl = util.intl;
    return intl.string(_modDef4246.gY3L8p);
  }
}