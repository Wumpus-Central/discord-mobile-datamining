// discord_app/modules/conjure/server_share/openConjureMovedProject.native.tsx
import KeyboardManagerUtils from "../../../utils/native/KeyboardManagerUtils.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import openConjureHomeScreenDefault from "../home/native/openConjureHomeScreen.tsx";
import conjureProjectLeaveRequests from "../builder/conjureProjectLeaveRequests.tsx";
import openConjureProject from "../projects/openConjureProject.tsx";
import size from "../../../../_runtime/metro/00002__.js";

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
}
