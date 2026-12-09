// === Module 15643: AutoUpdateStore ===

// Module 15643 (AutoUpdateStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;

function handleChangeState(type) {
  type = type.type;
}
function withdrawPhoenixSwitch() {
  if (null == c1) {
    return false;
  } else {
    c1 = null;
  }
}
let type = "UPDATE_NOT_AVAILABLE";
let c1 = null;
const Store = initializeDefault.Store;
class AutoUpdateStore extends Store {
}
const prototype = AutoUpdateStore.prototype;
prototype["getState"] = function getState() {
  return type;
};
prototype["isPhoenixSwitchReady"] = function isPhoenixSwitchReady() {
  return null != c1;
};
AutoUpdateStore.displayName = "AutoUpdateStore";
const autoUpdateStore = new AutoUpdateStore(DispatcherDefault, {
  CHECKING_FOR_UPDATES: handleChangeState,
  UPDATE_NOT_AVAILABLE: handleChangeState,
  UPDATE_AVAILABLE: handleChangeState,
  UPDATE_MANUALLY: handleChangeState,
  UPDATE_ERROR: handleChangeState,
  UPDATE_DOWNLOADED: handleChangeState,
  AUTO_UPDATER_PHOENIX_SWITCH_READY: function handlePhoenixSwitchReady(userId) {
    userId = userId.userId;
    if (c1 === userId) {
      return false;
    } else {
      c1 = userId;
    }
  },
  MULTI_ACCOUNT_SWITCH_START: withdrawPhoenixSwitch,
  LOGOUT: withdrawPhoenixSwitch,
  CONNECTION_OPEN: function handleConnectionOpen(user) {
    if (null != c1) {
      if (user.user.id !== c1) {
        c1 = null;
      }
    }
    return false;
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("stores/AutoUpdateStore.tsx");

export default autoUpdateStore;