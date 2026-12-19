// discord_app/modules/user_profile/native/UserProfileRolesCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import GlobalUtils from "../../../utils/GlobalUtils.tsx";
import GuildRoleUtils from "../../../utils/GuildRoleUtils.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../_runtime/05854_LinearGradient.js";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import useRoleGradient from "../../premium/powerups/hooks/useRoleGradient.tsx";
import ClipboardUtils from "../../../utils/ClipboardUtils.native.tsx";
import VerifiedRoleIconDefault from "../../connections/native/VerifiedRoleIcon.tsx";
import RoleIconDefault from "../../roles/native/RoleIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";

require = fn;
function RoleDot(guildId) {
  ({ role, color } = guildId);
  const tmp = closure_13();
  const featureCheckedRoleColorStringsForRole = useRoleGradient.useFeatureCheckedRoleColorStringsForRole(
    guildId.guildId,
    role,
    role.colorStrings,
  );
  if (null != featureCheckedRoleColorStringsForRole) {
    const primaryColor = featureCheckedRoleColorStringsForRole.primaryColor;
    items = [primaryColor, , ,];
    ({ secondaryColor: arr2[1], tertiaryColor: arr2[2] } = featureCheckedRoleColorStringsForRole);
    items[3] = primaryColor;
    const found = items.filter(GlobalUtils.isNotNullish);
    const obj2 = { colors: found, start: { x: 0, y: 0 }, end: { x: 1, y: 0 }, style: tmp.roleDot };
    return React6(LinearGradientDefault, obj2);
  } else {
    const items1 = [tmp.roleDot];
    if (color == null) {
      color = metroImportDefault;
    }
    const obj3 = { style: null };
    const obj4 = { backgroundColor: color };
    items1[1] = obj4;
    obj3.style = items1;
    return React6(View, obj3);
  }
}
class RoleItem {
  constructor(arg0) {
    role = global.role;
    guildId = global.guildId;
    ({ color, variant } = global);
    if (variant === undefined) {
      tmp = closure_12;
      variant = closure_12.FILLED;
    }
    closure_2 = undefined;
    colorString = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    tmp2 = closure_13();
    items = [,];
    items[0] = tmp2.role;
    items[1] = variant === closure_12.OUTLINED ? tmp2.roleOutlined : tmp2.roleFilled;
    if (role.name.length <= MAX_VISUAL_ROLE_LENGTH) {
      name = role.name;
    } else {
      name1 = role.name;
      num = 0;
      tmp4 = globalThis;
      _HermesInternal = HermesInternal;
      str = "...";
      str2 = "";
      name = "" + name1.slice(0, tmp3) + "...";
    }
    closure_2 = name;
    if (color == null) {
      color = role.colorString;
    }
    colorString = color;
    tmp5 = role;
    tmp6 = closure_2;
    obj = role(closure_2[11]);
    obj1 = { guildId, roleId: role.id, size: 12 };
    roleIconProps = obj.useRoleIconProps(obj1);
    closure_4 = roleIconProps;
    tags = role.tags;
    guild_connections = undefined;
    if (tags != null) {
      guild_connections = tags.guild_connections;
    }
    renderContent = function renderContent() {
      if (closure_5) {
        const obj2 = { roleId: role.id, guildId, roleColor: null, size: 12, displayRoleIcon: false };
        let colorString;
        if (role != null) {
          colorString = role.colorString;
        }
        obj2.roleColor = colorString;
        let tmp3Result = React6(VerifiedRoleIconDefault, obj2);
        let tmp10 = React6;
      } else {
        const obj = { role, guildId, color };
        tmp3Result = React6(RoleDot, obj);
        tmp10 = React6;
      }
      const children = [tmp3Result, tmp10(Text_Text.Text, { variant: "body-xs/medium", children: name })];
      let tmp10Result = null;
      if (null != roleIconProps) {
        const obj4 = {};
        const merged = Object.assign(roleIconProps);
        obj4.layout = "pill";
        tmp10Result = tmp10(RoleIconDefault, obj4);
      }
      children[2] = tmp10Result;
      return closure_2_11(refs, { children });
    };
    closure_5 = undefined !== guild_connections;
    DeveloperMode = tmp5(tmp6[12]).DeveloperMode;
    items1 = [,];
    items1[0] = role.id;
    items1[1] = name;
    setting = DeveloperMode.useSetting();
    items2 = [, ,];
    items2[0] = role;
    items2[1] = name;
    items2[2] = roleIconProps;
    callback = colorString.useCallback(() => {
      ClipboardUtils.copy(role.id);
      ToastUtils.roleIdCopied(name);
    }, items1);
    tmp12 = jsx;
    if (setting) {
      obj5 = {
        onPress: null,
        onLongPress: null,
        accessibilityRole: "button",
        accessibilityLabel: null,
        accessibilityHint: null,
        style: null,
        children: null,
      };
      obj5.onPress = callback;
      obj5.onLongPress = tmp11;
      obj5.accessibilityLabel = name;
      intl = tmp5(tmp6[15]).intl;
      obj5.accessibilityHint = intl.string(tmp5(tmp6[15]).t.sMsaLg);
      obj5.style = items;
      num3 = 0;
      obj5.children = renderContent();
      tmp12Result = tmp12(tmp5(tmp6[21]).PressableHighlight, obj5);
    } else {
      tmp13 = closure_4;
      obj6 = { style: null, children: null };
      obj6.style = items;
      num2 = 0;
      obj6.children = renderContent();
      tmp12Result = tmp12(closure_4, obj6);
    }
    return tmp12Result;
  }
}
class RolesList {
  constructor(arg0) {
    guildMemberRoleIds = global.guildMemberRoleIds;
    guildId = global.guildId;
    variant = global.variant;
    tmp = closure_13();
    obj = guildMemberRoleIds(variant[22]);
    items = [];
    items[0] = closure_6;
    items1 = [,];
    items1[0] = guildMemberRoleIds;
    items1[1] = guildId;
    stateFromStoresArray = obj.useStateFromStoresArray(
      items,
      () => {
        const manyRoles = GuildRoleStore.getManyRoles(guildId, guildMemberRoleIds);
        return manyRoles.sort(GuildRoleUtils.compareGuildRoles);
      },
      items1,
    );
    tmp2 = null;
    if (0 !== stateFromStoresArray.length) {
      tmp3 = jsx;
      tmp4 = View;
      obj1 = { style: null, children: null };
      obj1.style = tmp.roleContainer;
      obj1.children = stateFromStoresArray.map((role) => React6(RoleItem, { role, guildId, variant }, role.id));
      tmp2 = jsx(View, obj1);
    }
    return tmp2;
  }
}
const View = fn(17).View;
const Constants = fn(1071);
({ DEFAULT_ROLE_COLOR_HEX: metroImportDefault, MAX_VISUAL_ROLE_LENGTH: closure_8 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_9, Fragment: closure_10, jsxs: closure_11 } = jsxProd);
const application_id = { FILLED: "filled", OUTLINED: "outlined" };
const createStyles = fn(5299);
let obj2 = {
  roleContainer: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  role: { flexDirection: "row", alignItems: "center", columnGap: 4, borderRadius: nativeDefault.radii.sm },
  roleFilled: null,
  roleOutlined: null,
  roleDot: null,
};
let obj3 = { flexDirection: "row", alignItems: "center", columnGap: 4, borderRadius: nativeDefault.radii.sm };
obj2.roleFilled = { padding: 6, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let obj4 = { padding: 6, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj2.roleOutlined = { padding: 5, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_NORMAL };
let size = { borderRadius: nativeDefault.radii.round, height: 12, width: 12 };
obj2.roleDot = size;
const state = createStyles.createStyles(obj2);
size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileRolesCard.tsx");

export default function UserProfileRolesCard(userId) {
  userId = userId.userId;
  const guildId = userId.guildId;
  items = [GuildMemberStore];
  const items1 = [userId, guildId];
  const stateFromStores = userId(504).useStateFromStores(
    items,
    () => GuildMemberStore.getMember(guildId, userId),
    items1,
  );
  let roles;
  if (stateFromStores != null) {
    roles = stateFromStores.roles;
  }
  if (roles == null) {
    roles = [];
  }
  let tmp4 = null;
  if (0 !== roles.length) {
    const obj2 = { title: null, style: null, children: null };
    const intl = tmp(1114).intl;
    obj2.title = intl.string(tmp(1114).t["LPJmL/"]);
    obj2.style = userId.style;
    const obj3 = { guildId, guildMemberRoleIds: roles, variant: constants.OUTLINED };
    obj2.children = closure_9(RolesList, obj3);
    tmp4 = closure_9(guildId(7785), obj2);
    const tmp7 = guildId(7785);
  }
  return tmp4;
}
export { RoleItem };
export { RolesList };
