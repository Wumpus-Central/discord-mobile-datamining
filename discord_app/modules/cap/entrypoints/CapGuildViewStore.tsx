// discord_app/modules/cap/entrypoints/CapGuildViewStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ChannelConstants from "../../channel/ChannelConstants.tsx";
import CapGuildConstants from "CapGuildConstants.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const CAP_GUILD_ID = CapGuildConstants.CAP_GUILD_ID;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const Store = initializeDefault.Store;
class CapGuildViewStore extends Store {}
const prototype = CapGuildViewStore.prototype;
prototype["initialize"] = function initialize() {
  const _default = UserStore.default;
  this.userStore = _default;
  this.waitFor(_default);
};
prototype["canAccess"] = function canAccess() {
  return false;
};
prototype["getModel"] = function getModel() {
  return this.model;
};
prototype["setModel"] = function setModel(model) {
  this.model = model;
};
prototype["resolveRoute"] = function resolveRoute(channelId) {
  if (null != channelId) {
    if (isStaticChannelRoute(channelId)) {
      const obj = { guildId: CAP_GUILD_ID, route: null };
      items = [undefined, null];
      obj.route = items;
      let route = obj;
    }
    return route;
  }
  const model = this.model;
  route = undefined;
  if (model != null) {
    route = model.resolveRoute(channelId);
  }
  if (route == null) {
    route = null;
  }
};
prototype["getChannelList"] = function getChannelList() {
  const readList = this.readList;
  let list;
  if (readList != null) {
    list = readList();
  }
  return list;
};
prototype["setChannelList"] = function setChannelList(readList) {
  this.readList = readList;
};
CapGuildViewStore.displayName = "CapGuildViewStore";
const capGuildViewStore = new CapGuildViewStore(DispatcherDefault, {});
const result = size.fileFinishedImporting("modules/cap/entrypoints/CapGuildViewStore.tsx");

export default capGuildViewStore;
export { CapGuildViewStore };
