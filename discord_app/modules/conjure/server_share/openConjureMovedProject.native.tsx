// === Module 19117: openConjureMovedProject ===

// Module 19117 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2024 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10821 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10860 */;
import openConjureProject from "openConjureProject" /* 12369 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/server_share/openConjureMovedProject.native.tsx");

export default function openConjureMovedProject(id, guildId) {
  const conjureProjectLeave = conjureProjectLeaveRequests.requestConjureProjectLeave(id.id, { type: "moved", guildId });
  if (null != guildId) {
    const result = KeyboardManagerUtils.dismissGlobalKeyboard();
    const tmpResult = KeyboardManagerUtils;
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    openConjureProject.openConjureProject(guildId, id.id);
    const tmpResult2 = openConjureProject;
  } else {
    openConjureHomeScreenDefault(id.id);
  }
  const obj2 = { type: "moved", guildId };
};