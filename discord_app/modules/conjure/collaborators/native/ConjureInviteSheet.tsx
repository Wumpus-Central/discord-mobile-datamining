// discord_app/modules/conjure/collaborators/native/ConjureInviteSheet.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import _modDef4454 from "../../intl/ConjureUntranslated.messages.js";
import UserUtils from "../../../../utils/UserUtils.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import NicknameUtils from "../../../../utils/NicknameUtils.tsx";
import ShieldUserIcon from "../../../../design/components/Icon/native/redesign/generated/ShieldUserIcon.tsx";
import CrownIcon from "../../../../design/components/Icon/native/redesign/generated/CrownIcon.tsx";
import ConjureCollaboratorRolesSheetDefault from "ConjureCollaboratorRolesSheet.tsx";
import useConjureRoleIconColorsDefault from "../useConjureRoleIconColors.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
function OwnerRow(guildId) {
  guildId = guildId.guildId;
  const tmp = closure_9();
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const name = NicknameUtils.useName(guildId, null, stateFromStores);
  const userTag = UserUtils.useUserTag(stateFromStores, { decoration: "auto" });
  if (null == stateFromStores) {
    return null;
  } else {
    const intl = util.intl;
    const obj4 = { name };
    const formatToPlainStringResult = intl.formatToPlainString(_modDef4454.yKH2Ha, obj4);
    const obj5 = { style: tmp.row, accessible: true, accessibilityLabel: null, children: null };
    const items1 = [formatToPlainStringResult, ,];
    const intl2 = util.intl;
    items1[1] = intl2.string(_modDef4454.pOV8et);
    items1[2] = userTag;
    obj5.accessibilityLabel = items1.join(", ");
    const obj6 = { size: native.AvatarSizes.REFRESH_MEDIUM_32, user: stateFromStores, guildId, animate: false };
    const items2 = [timestampProducer(native.Avatar, obj6)];
    const obj7 = { style: tmp.rowText, children: null };
    const obj8 = { style: tmp.ownerName, children: null };
    const obj9 = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: formatToPlainStringResult };
    const items3 = [timestampProducer(Text_Text.Text, obj9)];
    const obj10 = { size: "xxs", color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
    items3[1] = timestampProducer(CrownIcon.CrownIcon, obj10);
    obj8.children = items3;
    const items4 = [metroImportDefault(View, obj8)];
    const obj11 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: userTag };
    items4[1] = timestampProducer(Text_Text.Text, obj11);
    obj7.children = items4;
    items2[1] = metroImportDefault(View, obj7);
    obj5.children = items2;
    return metroImportDefault(View, obj5);
  }
}
function RoleIcon(color) {
  const tmp = closure_9();
  const token = useToken.useToken(nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND);
  const tmp6 = useConjureRoleIconColorsDefault(color.color, token);
  items = [tmp.roleIcon];
  let tmp9 = null != tmp6;
  if (tmp9) {
    const obj2 = { backgroundColor: tmp6.circle };
    tmp9 = obj2;
  }
  const obj3 = { style: items, children: null };
  items[1] = tmp9;
  let icon;
  if (tmp6 != null) {
    icon = tmp6.icon;
  }
  if (icon == null) {
    icon = nativeDefault.colors.ICON_SUBTLE;
  }
  obj3.children = timestampProducer(ShieldUserIcon.ShieldUserIcon, { size: "xs", color: icon });
  return timestampProducer(View, obj3);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault, Fragment: closure_8 } = jsxProd);
const createStyles = fn(5315);
let obj2 = { body: { gap: nativeDefault.space.PX_16 }, row: null, rowText: null, ownerName: null, roleIcon: null };
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.row = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  minHeight: nativeDefault.space.PX_48,
};
obj2.rowText = { flex: 1 };
let obj4 = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_12,
  minHeight: nativeDefault.space.PX_48,
};
obj2.ownerName = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
};
obj2.roleIcon = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureInviteSheet.tsx");

export default function ConjureInviteSheet(guildId) {
  guildId = guildId.guildId;
  roleIds = undefined;
  saving = undefined;
  setRoleIds = undefined;
  let string = closure_9();
  let stringResult = roleIds;
  const tmp3 = string(roleIds[6])(guildId.projectId, guildId);
  ({ collaborationEnabled, roleIds } = tmp3);
  ({ roles, saving } = tmp3);
  ({ error, setRoleIds } = tmp3);
  items = [guildId, roleIds, setRoleIds];
  ({ showsManageServerDefault, setCollaborationEnabled } = tmp3);
  let intl = guildId;
  const callback = saving.useCallback(
    () => ConjureCollaboratorRolesSheetDefault({ guildId, initialSelectedRoleIds: roleIds, onSave: setRoleIds }),
    items,
  );
  let obj = { header: null, children: null };
  const obj2 = { title: null, subtitle: null };
  const intl2 = guildId(roleIds[10]).intl;
  obj2.title = intl2.string(string(roleIds[11]).zUcO9c);
  const intl3 = guildId(roleIds[10]).intl;
  obj2.subtitle = intl3.string(string(roleIds[11]).OFOZdo);
  obj.header = closure_6(guildId(roleIds[9]).BottomSheetTitleHeader, obj2);
  const obj3 = { style: string.body, children: null };
  let obj4 = { hasIcons: false, children: null };
  const obj5 = { label: null, value: null, onValueChange: null };
  const intl4 = guildId(roleIds[10]).intl;
  obj5.label = intl4.string(string(roleIds[11]).hu9tJJ);
  obj5.value = collaborationEnabled;
  obj5.onValueChange = setCollaborationEnabled;
  obj4.children = closure_6(guildId(roleIds[13]).TableSwitchRow, obj5);
  const items1 = [closure_6(guildId(roleIds[12]).TableRowGroup, obj4), ,];
  let tmp5Result = null;
  if (null != error) {
    const obj6 = { accessibilityRole: "alert", children: null };
    const obj7 = { variant: "body-xs/normal", color: "text-feedback-critical", children: error };
    obj6.children = closure_6(intl(stringResult[14]).Text, obj7);
    tmp5Result = closure_6(tmp7, obj6);
  }
  items1[1] = tmp5Result;
  if (!collaborationEnabled) {
    items1[2] = null;
    obj3.children = items1;
    obj.children = closure_7(tmp7, obj3);
    return closure_6(guildId(roleIds[8]).ActionSheet, obj);
  } else {
    const obj8 = { hasIcons: true, children: null };
    const obj9 = { icon: null, label: null, arrow: true, disabled: null, onPress: null };
    const obj10 = { IconComponent: intl(stringResult[17]).PlusSmallIcon };
    obj9.icon = closure_6(intl(stringResult[16]).TableRowIcon, obj10);
    const intl5 = intl(stringResult[10]).intl;
    obj9.label = intl5.string(tmp(stringResult[11]).hNgDMY);
    obj9.disabled = saving;
    obj9.onPress = callback;
    obj8.children = closure_6(intl(stringResult[15]).TableRow, obj9);
    const items2 = [closure_6(intl(stringResult[12]).TableRowGroup, obj8)];
    const obj11 = { title: null };
    const intl6 = intl(stringResult[10]).intl;
    obj11.title = intl6.string(tmp(stringResult[11]).TWZLHf);
    const items3 = [closure_6(intl(stringResult[12]).TableRowGroupTitle, obj11), ,];
    const obj12 = { guildId };
    items3[1] = closure_6(OwnerRow, obj12);
    if (showsManageServerDefault) {
      const obj13 = { style: string.row, children: null };
      const items4 = [closure_6(RoleIcon, { color: null })];
      const obj14 = {
        variant: "body-md/medium",
        color: "text-strong",
        lineClamp: 1,
        style: string.rowText,
        children: null,
      };
      intl = intl(stringResult[10]).intl;
      string = intl.string;
      stringResult = string(tmp(stringResult[11]).Ukbq9W);
      obj14.children = stringResult;
      items4[1] = closure_6(intl(stringResult[14]).Text, obj14);
      obj13.children = items4;
      let mapped = closure_7(tmp7, obj13);
    } else {
      mapped = roles.map((children) => {
        closure_0 = children;
        const obj = { style: string.row, children: null };
        items = [
          closure_1_6(RoleIcon, { color: children.colorString }),
          closure_1_6(guildId(roleIds[14]).Text, {
            variant: "body-md/medium",
            color: "text-strong",
            lineClamp: 1,
            style: string.rowText,
            children: children.name,
          }),
        ];
        const obj4 = {
          variant: "icon-only",
          size: "sm",
          icon: closure_1_6(guildId(roleIds[19]).XSmallIcon, {
            color: string(roleIds[5]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT,
          }),
          accessibilityLabel: null,
          disabled: null,
          onPress: null,
        };
        const intl = guildId(roleIds[10]).intl;
        obj4.accessibilityLabel = intl.formatToPlainString(string(roleIds[11]).jzv67E, { role: children.name });
        obj4.disabled = saving;
        obj4.onPress = function onPress() {
          return setRoleIds(roleIds.filter((item) => item !== id.id));
        };
        items[2] = closure_1_6(guildId(roleIds[18]).IconButton, obj4);
        obj.children = items;
        return closure_1_7(setRoleIds, obj, children.id);
      });
    }
    const obj15 = { children: null };
    const obj16 = { children: null };
    items3[2] = mapped;
    obj16.children = items3;
    items2[1] = closure_7(tmp7, obj16);
    obj15.children = items2;
    closure_7(closure_8, obj15);
  }
}
