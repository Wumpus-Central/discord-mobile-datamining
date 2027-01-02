// discord_app/modules/conjure/server_workspace/ConjureServerProjectVisitStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

let map = new Map();
const Store = initializeDefault.Store;
class ConjureServerProjectVisitStore extends Store {}
ConjureServerProjectVisitStore.prototype["getVisit"] = function getVisit(id) {
  value = map.get(id);
  if (value == null) {
    value = null;
  }
  return value;
};
ConjureServerProjectVisitStore.displayName = "ConjureServerProjectVisitStore";
const conjureServerProjectVisitStore = new ConjureServerProjectVisitStore(DispatcherDefault, {
  CONJURE_SERVER_PROJECT_VISIT: function handleVisit(projectId) {
    projectId = projectId.projectId;
    const timestamp = Date.now();
    if (projectId.open) {
      const obj2 = { openedAt: timestamp, closedAt: null };
      const result = map.set(projectId, obj2);
      return true;
    } else {
      value = map.get(projectId);
      let flag = null != value && null == value.closedAt;
      if (flag) {
        const obj3 = {};
        const merged = Object.assign(value);
        obj3.closedAt = timestamp;
        const result1 = map.set(projectId, obj3);
        flag = true;
      }
      return flag;
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    return map.delete(projectId.projectId);
  },
  LOGOUT: function handleLogout() {
    map = new Map();
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_workspace/ConjureServerProjectVisitStore.tsx");

export default conjureServerProjectVisitStore;
