// discord_app/modules/connections/native/VerifiedRoleIcon.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import LinkIcon from "../../../design/components/Icon/native/redesign/generated/LinkIcon.tsx";
import useRoleIconProps from "../../roles/useRoleIconProps.tsx";
import getIconColorOnRoleColor from "../../roles/native/getIconColorOnRoleColor.tsx";
import RoleIconDefault from "../../roles/native/RoleIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const Constants = fn(1071);
({ DEFAULT_ROLE_COLOR_HEX: closure_4, EMPTY_STRING_SNOWFLAKE_ID: hasOwnProperty } = Constants);
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj2 = {
  iconContainer: { alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/connections/native/VerifiedRoleIcon.tsx");

export default function VerifiedRoleIcon(arg0) {
  ({ role, roleId, roleColor, size } = arg0);
  ({ guildId, style, displayRoleIcon } = arg0);
  if (roleColor == null) {
    let colorString;
    if (role != null) {
      colorString = role.colorString;
    }
    roleColor = colorString;
  }
  if (roleColor == null) {
    roleColor = React4;
  }
  const tmp = closure_7();
  const diff = size - (size / 8) * 2;
  const iconColorOnRoleColor = getIconColorOnRoleColor.getIconColorOnRoleColor(roleColor);
  const obj3 = { guildId, roleId: null, size: null };
  if (roleId == null) {
    let id;
    if (role != null) {
      id = role.id;
    }
    roleId = id;
  }
  if (roleId == null) {
    roleId = hasOwnProperty;
  }
  obj3.roleId = roleId;
  obj3.size = diff;
  const roleIconProps = useRoleIconProps.useRoleIconProps(obj3);
  const obj4 = { style: null, children: null };
  items = [style, tmp.iconContainer, { width: size, height: size, backgroundColor: roleColor }];
  obj4.style = items;
  if (false !== displayRoleIcon) {
    if (null != roleIconProps) {
      const obj5 = {};
      const merged = Object.assign(roleIconProps);
      let tmp9Result = jsx(RoleIconDefault, {});
    }
    obj4.children = tmp9Result;
    return <tmp10 {...obj4} />;
  }
  tmp9Result = jsx(LinkIcon.LinkIcon, {
    style: { width: diff, height: diff },
    size: "custom",
    color: iconColorOnRoleColor,
  });
  const obj6 = { style: { width: diff, height: diff }, size: "custom", color: iconColorOnRoleColor };
}
