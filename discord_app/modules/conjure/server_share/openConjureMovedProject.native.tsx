// === Module 19193: openConjureMovedProject ===

// Module 19193 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2023 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10675 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10709 */;
import openConjureProject from "openConjureProject" /* 12192 */;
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