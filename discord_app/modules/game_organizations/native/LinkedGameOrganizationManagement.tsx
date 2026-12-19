// discord_app/modules/game_organizations/native/LinkedGameOrganizationManagement.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import RolePillDefault from "../../../components_native/common/RolePill.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const View = fn(17).View;
const GuildSettingsSections = fn(1071).GuildSettingsSections;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5299);
let obj2 = { divider: { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE } };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkedGameOrganizationManagement.tsx");

export default function LinkedGameOrganizationManagement(arg0) {
  ({ guild, gameOrganization } = arg0);
  _require = undefined;
  const tmp = closure_7();
  _require = require("useNavigation").useNavigation();
  const id = guild.id;
  const tmp5 = id(21017)(guild, gameOrganization);
  ({ roles, channelLinks } = tmp5);
  let tmp9Result6 = channelLinks.length > 0;
  let tmp9Result5 = roles.length > 0;
  ({ application, game, canUnlink, canManageRoles, canManageLinkedChannels } = tmp5);
  const obj2 = { spacing: id(575).space.PX_24, children: null };
  const obj3 = { gameOrganization, application, game, trailing: null };
  let tmp9Result = null;
  const obj = require("useNavigation");
  if (canUnlink) {
    const obj4 = { guildId: id, gameOrganization };
    tmp9Result = closure_5(tmp4(21019), obj4);
  }
  obj3.trailing = tmp9Result;
  items = [closure_5(id(21010), obj3), , ,];
  let tmp9Result4 = tmp9Result5;
  if (tmp9Result5) {
    const obj5 = { title: null, description: null, onPress: null, children: null };
    const intl = tmp2(1114).intl;
    obj5.title = intl.string(tmp4(2708).WAlYvN);
    const intl2 = tmp2(1114).intl;
    obj5.description = intl2.string(tmp4(2708).YS7wFr);
    let fn = null;
    if (canManageRoles) {
      fn = () => closure_0.push(GuildSettingsSections.ROLES);
    }
    obj5.onPress = fn;
    const obj6 = { children: null };
    const tmp4Result = tmp4(21011);
    obj6.children = roles.map((role) => hasOwnProperty(RolePillDefault, { role, guildId: id }, role.id));
    obj5.children = closure_5(tmp4(21012), obj6);
    tmp9Result4 = closure_5(tmp4Result, obj5);
    const tmp4Result3 = tmp4(21012);
  }
  items[1] = tmp9Result4;
  if (tmp9Result5) {
    tmp9Result5 = tmp9Result6;
  }
  if (tmp9Result5) {
    const obj7 = { style: tmp.divider };
    tmp9Result5 = closure_5(View, obj7);
  }
  items[2] = tmp9Result5;
  if (tmp9Result6) {
    const obj8 = { title: null, description: null, onPress: null, children: null };
    const intl3 = tmp2(1114).intl;
    obj8.title = intl3.string(tmp4(2708)["/HzaEf"]);
    const intl4 = tmp2(1114).intl;
    obj8.description = intl4.string(tmp4(2708)["6w1vpt"]);
    let fn2 = null;
    if (canManageLinkedChannels) {
      fn2 = () => closure_0.push(GuildSettingsSections.LOBBIES_LINKED);
    }
    obj8.onPress = fn2;
    const obj9 = { links: channelLinks };
    obj8.children = closure_5(tmp4(21013), obj9);
    tmp9Result6 = closure_5(tmp4(21011), obj8);
    const tmp4Result4 = tmp4(21011);
  }
  items[3] = tmp9Result6;
  obj2.children = items;
  return closure_6(require("Stack/Stack").Stack, obj2);
}
