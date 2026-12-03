// === Module 20267: useCommandPermissionIdentifier ===

// Module 20267 (useCommandPermissionIdentifier)
import useChannelName from "useChannelName" /* 5766 */;
import ChannelStore from "ChannelStore" /* 5000 */;
import GuildMemberStore from "GuildMemberStore" /* 5063 */;
import GuildRoleStore from "GuildRoleStore" /* 5057 */;
import RelationshipStore from "RelationshipStore" /* 5093 */;
import StreamerModeStore from "StreamerModeStore" /* 5208 */;
import UserStore from "UserStore" /* 1388 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_settings/integrations/permission/useCommandPermissionIdentifier.tsx");

export function useCommandPermissionChannel(id, id, getChannelIconComponentWithGuild) {
  _require = id;
  dependencyMap = id;
  const tmp = id === require("ApplicationCommandUtils").allChannelsSentinel(id.id);
  closure_3 = tmp;
  const obj = require("ApplicationCommandUtils");
  items = [getChannelIconComponentWithGuild, UserStore, RelationshipStore];
  const items1 = [getChannelIconComponentWithGuild, id, id, tmp];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(items, () => {
    if (closure_3) {
      return { icon: "fileFinishedImporting", name: "AnalyticEvents", categoryName: "AnalyticEvents" };
    } else {
      const channel = ChannelStore.getChannel(closure_1);
      let parent_id;
      if (channel != null) {
        parent_id = channel.parent_id;
      }
      let channel1 = null;
      if (null != parent_id) {
        channel1 = ChannelStore.getChannel(channel.parent_id);
      }
      let tmp6;
      if (null != channel) {
        tmp6 = getChannelIconComponentWithGuild(channel, closure_0);
      }
      const obj2 = { icon: tmp6, name: null, categoryName: null };
      let channelName;
      if (null != channel) {
        channelName = useChannelName.computeChannelName(channel, UserStore, RelationshipStore);
      }
      obj2.name = channelName;
      let channelName1;
      if (null != channel1) {
        channelName1 = useChannelName.computeChannelName(channel1, UserStore, RelationshipStore);
      }
      obj2.categoryName = channelName1;
      return obj2;
    }
  }, items1);
  return { isAllChannels: tmp, icon: stateFromStoresObject.icon, name: stateFromStoresObject.name, categoryName: stateFromStoresObject.categoryName };
}
export function useCommandPermissionRole(id, id) {
  _require = id;
  dependencyMap = id;
  items = [GuildRoleStore];
  const items1 = [id, id];
  return require("initialize").useStateFromStores(items, () => GuildRoleStore.getRole(closure_0, closure_1), items1);
}
export function useCommandPermissionUser(id, id) {
  _require = id;
  dependencyMap = id;
  const obj = { user: null, nick: null, showTag: null };
  items = [UserStore];
  const items1 = [id];
  obj.user = require("initialize").useStateFromStores(items, () => UserStore.getUser(closure_1), items1);
  const obj2 = require("initialize");
  const items2 = [GuildMemberStore];
  const items3 = [id, id];
  obj.nick = require("initialize").useStateFromStores(items2, () => {
    const member = GuildMemberStore.getMember(closure_0, closure_1);
    let nick;
    if (member != null) {
      nick = member.nick;
    }
    return nick;
  }, items3);
  const obj3 = require("initialize");
  const items4 = [StreamerModeStore];
  obj.showTag = !require("initialize").useStateFromStores(items4, () => StreamerModeStore.hidePersonalInformation);
  return obj;
}