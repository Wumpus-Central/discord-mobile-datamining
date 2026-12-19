// === Module 21325: CapGuildViewStore ===

// Module 21325 (CapGuildViewStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import UserStore from "UserStore" /* 1391 */;
import ChannelConstants from "ChannelConstants" /* 5157 */;
import CapGuildConstants from "CapGuildConstants" /* 21326 */;
import size from "module_2" /* 2 */;

const CAP_GUILD_ID = CapGuildConstants.CAP_GUILD_ID;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const Store = initializeDefault.Store;
class CapGuildViewStore extends Store {
}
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