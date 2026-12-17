// === Module 19421: ConjureInviteButton ===

// Module 19421 (ConjureInviteButton)
import asyncRequireImpl from "asyncRequireImpl" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import useConjureInviteGuildIdDefault from "useConjureInviteGuildId" /* 19422 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureInviteButton.tsx");

export default function ConjureInviteButton(projectId) {
  projectId = projectId.projectId;
  const tmp3 = useConjureInviteGuildIdDefault(projectId);
  importDefault = tmp3;
  let tmp4 = null;
  if (null != tmp3) {
    const obj = { variant: "icon-only", icon: null, onPress: null, accessibilityLabel: null };
    const obj2 = { color: tmp(575).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
    obj.icon = jsx(projectId(6045).UserPlusIcon, { color: tmp(575).colors.CONTROL_ICON_ONLY_ICON_DEFAULT });
    obj.onPress = function onPress() {
      return ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(19423, dependencyMap.paths), "ConjureInviteSheet", { projectId, guildId });
    };
    const intl = projectId(1114).intl;
    obj.accessibilityLabel = intl.string(tmp(4454)["08CnFY"]);
    tmp4 = jsx(projectId(8186).IconButton, { variant: "icon-only", icon: null, onPress: null, accessibilityLabel: null });
  }
  return tmp4;
};