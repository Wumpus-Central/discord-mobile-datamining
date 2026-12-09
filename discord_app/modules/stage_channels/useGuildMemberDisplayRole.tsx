// === Module 6051: useGuildMemberDisplayRole ===

// Module 6051 (useGuildMemberDisplayRole)
import PermissionUtilsAll from "PermissionUtils" /* 5141 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import GuildStore from "GuildStore" /* 5075 */;

const require = globalThis.__r;

const require = fn;
function getHighestHoistedRole(arg0, arg1) {
  let tmp = arg2;
  if (arg2 === undefined) {
    items = [GuildStore, GuildMemberStore];
    tmp = items;
  }
  [obj, obj2] = tmp;
  if (null != arg0) {
    if (null != arg1) {
      const guild = obj.getGuild(arg0);
      if (null == guild) {
        return null;
      } else {
        const member = obj2.getMember(guild.id, arg1);
        let highestHoistedRole = null;
        if (null != member) {
          highestHoistedRole = PermissionUtilsAll.getHighestHoistedRole(guild, member);
        }
        return highestHoistedRole;
      }
    }
  }
  return null;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/stage_channels/useGuildMemberDisplayRole.tsx");

export default function useGuildMemberDisplayRole(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  items = [GuildStore, GuildMemberStore];
  const items1 = [arg0, arg1];
  return require("initialize").useStateFromStores(items, () => {
    items = [GuildStore, GuildMemberStore];
    return getHighestHoistedRole(closure_0, closure_1, items);
  }, items1);
};
export { getHighestHoistedRole };