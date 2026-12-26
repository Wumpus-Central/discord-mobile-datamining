// === Module 15911: GuildHeaderCountsStore ===

// Module 15911 (GuildHeaderCountsStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ChannelMemberStore from "ChannelMemberStore" /* 7972 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildMemberCountStore from "GuildMemberCountStore" /* 5766 */;
import UserStore from "UserStore" /* 1392 */;
import VoiceStateStore from "VoiceStateStore" /* 5590 */;

const obj = {};
const dependencyMap = obj;
const PersistedStore = initializeDefault.PersistedStore;
class GuildHeaderCountsStore extends PersistedStore {
}
const prototype = GuildHeaderCountsStore.prototype;
prototype["initialize"] = function initialize() {
  let tmp = arg0;
  if (arg0 === undefined) {
    tmp = obj;
  }
  this.waitFor(GuildMemberCountStore, ChannelMemberStore, UserStore, ChannelStore, VoiceStateStore, ChannelMemberStore);
  if (tmp == null) {
    tmp = obj;
  }
  closure_6 = tmp;
};
prototype["getState"] = function getState() {
  return closure_6;
};
prototype["getActiveChannelsCount"] = function getActiveChannelsCount(arg0) {
  let activeChannelsCount;
  if (dependencyMap[arg0] != null) {
    activeChannelsCount = tmp.activeChannelsCount;
  }
  return activeChannelsCount;
};
prototype["getOnlineCount"] = function getOnlineCount(arg0) {
  let onlineCount;
  if (dependencyMap[arg0] != null) {
    onlineCount = tmp.onlineCount;
  }
  return onlineCount;
};
prototype["getMemberCount"] = function getMemberCount(arg0) {
  let memberCount;
  if (dependencyMap[arg0] != null) {
    memberCount = tmp.memberCount;
  }
  return memberCount;
};
GuildHeaderCountsStore.displayName = "GuildHeaderCountsStore";
GuildHeaderCountsStore.persistKey = "GuildHeaderCountsStore";
const guildHeaderCountsStore = new GuildHeaderCountsStore(DispatcherDefault, {
  GUILD_HEADER_MEMBER_COUNT: function handleMemberCount(guildId) {
    guildId = guildId.guildId;
    if (null == dependencyMap[guildId]) {
      dependencyMap[guildId] = { activeChannelsCount: "fileBytes", onlineCount: "AnalyticEvents", memberCount: "AnalyticEvents" };
    }
    dependencyMap[guildId].memberCount = guildId.count;
  },
  GUILD_HEADER_ONLINE_COUNT: function handleOnlineCount(guildId) {
    guildId = guildId.guildId;
    if (null == dependencyMap[guildId]) {
      dependencyMap[guildId] = { activeChannelsCount: "fileBytes", onlineCount: "AnalyticEvents", memberCount: "AnalyticEvents" };
    }
    dependencyMap[guildId].onlineCount = guildId.count;
  },
  GUILD_HEADER_ACTIVE_CHANNELS_COUNT: function handleActiveChannelsCount(guildId) {
    guildId = guildId.guildId;
    if (null == dependencyMap[guildId]) {
      dependencyMap[guildId] = { activeChannelsCount: "fileBytes", onlineCount: "AnalyticEvents", memberCount: "AnalyticEvents" };
    }
    dependencyMap[guildId].activeChannelsCount = guildId.count;
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_action_sheet/native/GuildHeaderCountsStore.tsx");

export default guildHeaderCountsStore;