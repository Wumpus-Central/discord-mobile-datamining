// discord_app/modules/conjure/settings/ConjureSettingsStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
const map1 = new Map();
let closure_2 = [];
const Store = initializeDefault.Store;
class ConjureSettingsStore extends Store {}
const prototype = ConjureSettingsStore.prototype;
prototype["getSettings"] = function getSettings(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getLoadState"] = function getLoadState(arg0) {
  value = map1.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getDeclaredConnections"] = function getDeclaredConnections(projectId) {
  value = map.get(projectId);
  let connections;
  if (value != null) {
    connections = value.connections;
  }
  if (connections == null) {
    connections = closure_2;
  }
  return connections;
};
const conjureSettingsStore = new ConjureSettingsStore(DispatcherDefault, {
  CONJURE_SETTINGS_SET: function handleSettingsSet(projectId) {
    projectId = projectId.projectId;
    const result = map.set(projectId, projectId.settings);
    const result1 = map1.set(projectId, "loaded");
  },
  CONJURE_SETTINGS_LOAD_STATE_SET: function handleLoadStateSet(arg0) {
    ({ projectId, state } = arg0);
    value = map1.get(projectId);
    if (value !== state) {
      const result = map1.set(projectId, state);
    }
    return false;
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    if (!deleteResult) {
      if (!map1.delete(projectId)) {
        return false;
      }
    }
  },
  LOGOUT: function handleLogout() {
    if (0 === map.size) {
      if (0 === map1.size) {
        return false;
      }
    }
    map.clear();
    map1.clear();
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/settings/ConjureSettingsStore.tsx");

export default conjureSettingsStore;
