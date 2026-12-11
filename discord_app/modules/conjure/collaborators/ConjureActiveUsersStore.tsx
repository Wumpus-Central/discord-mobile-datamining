// discord_app/modules/conjure/collaborators/ConjureActiveUsersStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

let closure_0 = [];
const map = new Map();
const Store = initializeDefault.Store;
class ConjureActiveUsersStore extends Store {}
ConjureActiveUsersStore.prototype["getActiveUserIds"] = function getActiveUserIds(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = closure_0;
  }
  return value;
};
const conjureActiveUsersStore = new ConjureActiveUsersStore(DispatcherDefault, {
  CONJURE_ACTIVE_USERS_SET: function handleActiveUsersSet(projectId) {
    const result = map.set(projectId.projectId, projectId.userIds);
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(connState) {
    let deleteResult = "open" !== connState.connState;
    if (deleteResult) {
      deleteResult = map.delete(tmp);
    }
    return deleteResult;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/collaborators/ConjureActiveUsersStore.tsx");

export default conjureActiveUsersStore;
