// discord_app/modules/waterwheels/interest/InterestPickerSessionStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

let picks = [];
let c1 = false;
let id = null;
const PersistedStore = initializeDefault.PersistedStore;
class InterestPickerSessionStore extends PersistedStore {}
const prototype = InterestPickerSessionStore.prototype;
prototype["initialize"] = function initialize(ownerId) {
  ownerId = undefined;
  if (ownerId != null) {
    ownerId = ownerId.ownerId;
  }
  if (null != ownerId) {
    picks = ownerId.picks;
    if (picks == null) {
      picks = [];
    }
    items = picks;
  } else {
    items = [];
  }
  closure_0 = items;
  let ownerId1;
  if (ownerId != null) {
    ownerId1 = ownerId.ownerId;
  }
  if (ownerId1 == null) {
    ownerId1 = null;
  }
  id = ownerId1;
  c1 = false;
};
prototype["getState"] = function getState() {
  return { picks, ownerId: id };
};
prototype["getPicks"] = function getPicks() {
  items = [...closure_0];
  return items;
};
prototype["isPickerOpen"] = function isPickerOpen() {
  return c1;
};
InterestPickerSessionStore.displayName = "InterestPickerSessionStore";
InterestPickerSessionStore.persistKey = "InterestPickerSessionStore";
const interestPickerSessionStore = new InterestPickerSessionStore(DispatcherDefault, {
  WATERWHEELS_INTEREST_PICKER_SET_PICKS: function handleSetPicks(gameIds) {
    items = [...gameIds.gameIds];
    closure_0 = items;
  },
  WATERWHEELS_INTEREST_PICKER_OPEN_CHANGE: function handleOpenChange(open) {
    open = open.open;
    if (c1 === open) {
      return false;
    } else {
      c1 = open;
    }
  },
  LOGOUT: function handleLogout() {
    closure_0 = [];
    c1 = false;
    id = null;
  },
  CONNECTION_OPEN: function handleConnectionOpen(user) {
    user = user.user;
    let tmp = null != id;
    if (tmp) {
      tmp = id !== user.id;
    }
    if (tmp) {
      closure_0 = [];
      c1 = false;
    }
    id = user.id;
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/interest/InterestPickerSessionStore.tsx");

export default interestPickerSessionStore;
