// === Module 9180: useIsPinotNewChannelPrivate ===

// Module 9180 (useIsPinotNewChannelPrivate)
import PinotEligibility from "PinotEligibility" /* 9177 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import GuildRoleStore from "GuildRoleStore" /* 5110 */;
import GuildStore from "GuildStore" /* 5075 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/pinot/useIsPinotNewChannelPrivate.tsx");

export function useIsPinotNewChannelPrivate(guildId, categoryId) {
  _require = guildId;
  dependencyMap = categoryId;
  items = [ChannelStore, GuildStore, GuildRoleStore];
  const items1 = [guildId, categoryId];
  return require("initialize").useStateFromStores(items, () => {
    if (null != closure_1) {
      let channel = ChannelStore.getChannel(tmp);
    } else {
      channel = GuildStore.getGuild(closure_0);
    }
    let tmp6 = null != channel;
    if (tmp6) {
      tmp6 = !PinotEligibility.everyoneHasAccess(channel);
    }
    return tmp6;
  }, items1);
}