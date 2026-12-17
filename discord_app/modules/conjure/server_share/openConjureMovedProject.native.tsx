// === Module 19309: openConjureMovedProject ===

// Module 19309 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2026 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10953 */;
import openConjureProject from "openConjureProject" /* 12600 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19286 */;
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