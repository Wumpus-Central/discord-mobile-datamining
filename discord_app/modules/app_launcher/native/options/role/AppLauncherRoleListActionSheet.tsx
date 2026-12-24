// discord_app/modules/app_launcher/native/options/role/AppLauncherRoleListActionSheet.tsx
import GuildRoleMemberActionCreatorsAll from "../../../../guild_settings/GuildRoleMemberActionCreators.tsx";
import getIconColorOnRoleColor from "../../../../roles/native/getIconColorOnRoleColor.tsx";
import ShieldUserIcon from "../../../../../design/components/Icon/native/redesign/generated/ShieldUserIcon.tsx";
import AppLauncherOptionIconDefault from "../../base_components/AppLauncherOptionIcon.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import GuildRoleMemberCountStore from "../../../../guild_settings/GuildRoleMemberCountStore.tsx";
import GuildRoleStore from "../../../../../stores/GuildRoleStore.tsx";

const require = globalThis.__r;

require = fn;
class RoleIcon {
  constructor(arg0) {
    role = global.role;
    colorString = undefined;
    if (role != null) {
      colorString = role.colorString;
    }
    if (colorString == null) {
      colorString = DEFAULT_ROLE_COLOR_HEX;
    }
    str = "interactive-text-default";
    if (null != role) {
      obj = { backgroundColor: null };
      obj.backgroundColor = colorString;
      tmp3 = closure_0;
      tmp4 = closure_3;
      obj2 = closure_0(closure_3[7]);
      str = obj2.getIconColorOnRoleColor(colorString);
      tmp2 = obj;
    }
    obj1 = { icon: null, wrapperStyle: null };
    tmp5 = closure_1(closure_3[8]);
    obj1.icon = jsx(closure_0(closure_3[9]).ShieldUserIcon, { size: "sm", color: str });
    obj1.wrapperStyle = {};
    return jsx(tmp5, obj1);
  }
}
class RoleRow {
  constructor(arg0) {
    guildRole = global.guildRole;
    guildId = global.guildId;
    merged = Object.assign(global, Object.assign({ guildRole: 0, guildId: 0 }));
    tmp2 = guildRole;
    tmp3 = closure_3;
    obj = guildRole(closure_3[10]);
    items = [];
    items[0] = closure_6;
    stateFromStores = obj.useStateFromStores(items, () => {
      const roleMemberCount = GuildRoleMemberCountStore.getRoleMemberCount(guildId);
      let tmp2;
      if (roleMemberCount != null) {
        tmp2 = roleMemberCount[guildRole.id];
      }
      return tmp2;
    });
    items1 = [];
    items1[0] = guildId;
    tmp5 = isEveryoneRole(guildRole);
    effect = closure_5.useEffect(() => {
      const memberCounts = GuildRoleMemberActionCreatorsAll.fetchMemberCounts(guildId);
    }, items1);
    tmp7 = jsx;
    obj1 = { label: null, icon: jsx(RoleIcon, { role: guildRole }), trailing: null };
    obj5 = {
      lineClamp: 1,
      variant: "body-md/semibold",
      color: "mobile-text-heading-primary",
      children: guildRole.name,
    };
    obj1.label = jsx(guildRole(closure_3[13]).Text, obj5);
    tmp8 = null;
    if (!tmp5) {
      tmp8 = null;
      if (null != stateFromStores) {
        tmp9 = jsxs;
        obj6 = { variant: "body-sm/normal", color: "text-muted", children: null };
        items2 = [, ,];
        items2[0] = tmp7(tmp2(tmp3[14]).GroupIcon, { size: "xxs", color: "text-muted" });
        str = " ";
        items2[1] = " ";
        items2[2] = stateFromStores;
        obj6.children = items2;
        tmp8 = jsxs(tmp2(tmp3[13]).Text, obj6);
      }
    }
    obj1.trailing = tmp8;
    merged1 = Object.assign(merged);
    return tmp7(guildRole(closure_3[12]).TableRow, obj1, guildRole.id);
  }
}
const isEveryoneRole = fn(5306).isEveryoneRole;
const DEFAULT_ROLE_COLOR_HEX = fn(1071).DEFAULT_ROLE_COLOR_HEX;
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const AppLauncherRoleListActionSheet = "AppLauncherRoleListActionSheet";
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/app_launcher/native/options/role/AppLauncherRoleListActionSheet.tsx",
);

export default function AppLauncherRoleListActionSheet(channel) {
  ({ onRolePress: require, onActionSheetDismiss } = channel);
  first = undefined;
  _slicedToArray = undefined;
  let ref;
  const guild_id = channel.channel.guild_id;
  [first, _slicedToArray] = ref.useState("");
  ref = ref.useRef(null);
  items = [GuildRoleStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () =>
    GuildRoleStore.getSortedRoles(guild_id),
  );
  const items1 = [stateFromStores, first];
  const memo = ref.useMemo(
    () =>
      stateFromStores.filter((id) => {
        let tmp = closure_1_3 === id.id;
        if (!tmp) {
          const trimmed = closure_1_3.trim();
          tmp = onActionSheetDismiss(first[15])(trimmed, id.name.toLowerCase());
          const tmp4 = onActionSheetDismiss(first[15]);
        }
        return tmp;
      }),
    items1,
  );
  const obj2 = { option: channel.option, onDismiss: onActionSheetDismiss, children: null };
  const items2 = [
    closure_10(require("AppLauncherList").AppLauncherListSearchBar, {
      onChange: function handleQueryUpdate(str) {
        closure_4(str.toLowerCase());
        const current = ref.current;
        if (current != null) {
          current.scrollToOffset({ offset: 0, animated: false });
        }
      },
    }),
  ];
  if (0 === memo.length) {
    let tmp8Result = closure_10(require("AppLauncherList").AppLauncherListEmptyState, {});
  } else {
    const obj4 = {
      ref,
      data: memo,
      renderItem: function Item(item) {
        item = item.item;
        const index = item.index;
        return closure_1_10(RoleRow, {
          guildId: guild_id,
          guildRole: item,
          onPress() {
            require({ role: item });
            closure_1_1(first[16]).hideActionSheet(closure_1_12);
            onActionSheetDismiss();
          },
          start: 0 === index,
          end: index === memo.length - 1,
        });
      },
    };
    tmp8Result = closure_10(require("AppLauncherList").AppLauncherList, obj4);
  }
  items2[1] = tmp8Result;
  obj2.children = items2;
  return closure_11(require("AppLauncherCommandOptionActionSheet").AppLauncherCommandOptionActionSheet, obj2);
}
export const APP_LAUNCHER_ROLE_LIST_ACTION_SHEET_KEY = "AppLauncherRoleListActionSheet";
export { RoleIcon };
export { RoleRow };
