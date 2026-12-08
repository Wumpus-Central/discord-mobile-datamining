// === Module 11587: ChannelGuildNSFW ===

// Module 11587 (ChannelGuildNSFW)
import GuildNSFWDefault from "GuildNSFW" /* 11589 */;
import GatedContentDefault from "GatedContent" /* 11590 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5060 */;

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
  const obj2 = guildId(11588);
  const adminRestrictedServerGate = obj2.useAdminRestrictedServerGate(stateFromStores, guildId(5879).isAdminRestrictedServerGateChannel(channel));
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