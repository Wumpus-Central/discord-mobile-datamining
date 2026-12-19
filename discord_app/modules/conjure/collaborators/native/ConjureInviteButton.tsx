// discord_app/modules/conjure/collaborators/native/ConjureInviteButton.tsx
import asyncRequireImpl from "../../../../../_runtime/02127_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useConjureInviteGuildIdDefault from "../useConjureInviteGuildId.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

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
    obj.icon = jsx(projectId(6026).UserPlusIcon, { color: tmp(575).colors.CONTROL_ICON_ONLY_ICON_DEFAULT });
    obj.onPress = function onPress() {
      return ActionSheetActionCreatorsDefault.openLazy(
        asyncRequireImpl(19465, dependencyMap.paths),
        "ConjureInviteSheet",
        { projectId, guildId },
      );
    };
    const intl = projectId(1114).intl;
    obj.accessibilityLabel = intl.string(tmp(4434)["08CnFY"]);
    tmp4 = jsx(projectId(8173).IconButton, {
      variant: "icon-only",
      icon: null,
      onPress: null,
      accessibilityLabel: null,
    });
  }
  return tmp4;
}
