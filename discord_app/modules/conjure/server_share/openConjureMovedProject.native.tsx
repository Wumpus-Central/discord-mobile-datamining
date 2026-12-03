// === Module 18744: openConjureMovedProject ===

// Module 18744 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2021 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5579 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10606 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10609 */;
import openConjureProject from "openConjureProject" /* 14317 */;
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