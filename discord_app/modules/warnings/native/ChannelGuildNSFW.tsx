// === Module 11652: ChannelGuildNSFW ===

// Module 11652 (ChannelGuildNSFW)
import GuildNSFWDefault from "GuildNSFW" /* 11654 */;
import GatedContentDefault from "GatedContent" /* 11655 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5109 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/warnings/native/ChannelGuildNSFW.tsx");

export default function ChannelGuildNSFW(guildId) {
  guildId = guildId.guildId;
  const channel = guildId.channel;
  items = [GuildStore];
  const stateFromStores = guildId(504).useStateFromStores(items, () => GuildStore.getGuild(guildId));
  const obj = guildId(504);
  const obj2 = guildId(11653);
  const adminRestrictedServerGate = obj2.useAdminRestrictedServerGate(stateFromStores, guildId(5927).isAdminRestrictedServerGateChannel(channel));
  if (null == adminRestrictedServerGate) {
    const obj4 = { guildId, channelId: channel.id };
    let tmp10 = jsx(GuildNSFWDefault, { guildId, channelId: channel.id });
  } else {
    const obj5 = {};
    const merged = Object.assign(adminRestrictedServerGate);
    obj5.guildId = guildId;
    obj5.channelId = channel.id;
    tmp10 = jsx(GatedContentDefault, {});
  }
  return tmp10;
};