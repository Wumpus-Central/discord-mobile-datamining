// discord_app/modules/conjure/rail/ConjurePinnedAppsStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

function handleProjectUpdate(project) {
  project = project.project;
  let tmp3 = null != project;
  if (tmp3) {
    tmp3 = "user" !== project.install_scope;
  }
  if (tmp3) {
    const id = project.id;
    let id1 = AuthenticationStore.getId();
    if (id1 == null) {
      id1 = null;
    }
    let flag = false;
    if (null != id1) {
      flag = false;
      if (null != found.projectIdsByUser[id1]) {
        flag = false;
        if (arr.includes(id)) {
          found = arr.filter((item) => item !== projectId);
          projectIdsByUser = {};
          const merged = Object.assign(found.projectIdsByUser);
          if (found.length > 0) {
            projectIdsByUser[id1] = found;
          } else {
            delete tmp[tmp2];
          }
          found = { projectIdsByUser };
        }
      }
    }
    tmp3 = flag;
  }
  return tmp3;
}
function handleAuthChange() {
  return true;
}
let closure_2 = [];
let projectIdsByUser = { projectIdsByUser: {} };
let found = projectIdsByUser;
const PersistedStore = initializeDefault.PersistedStore;
class ConjurePinnedAppsStore extends PersistedStore {}
const prototype = ConjurePinnedAppsStore.prototype;
prototype["initialize"] = function initialize(projectIdsByUser) {
  this.waitFor(AuthenticationStore);
  projectIdsByUser = undefined;
  if (projectIdsByUser != null) {
    projectIdsByUser = projectIdsByUser.projectIdsByUser;
  }
  if (null != projectIdsByUser) {
    if (typeof projectIdsByUser === "object") {
      projectIdsByUser = {};
      const _Object = Object;
      const entries = Object.entries(projectIdsByUser);
      const tmp6 = entries[Symbol.iterator]();
      while (tmp6 !== undefined) {
        let tmp11 = _slicedToArray(tmp8, 2);
        [tmp12, tmp13] = tmp11;
        let _Array = Array;
        if (Array.isArray(tmp13)) {
          let _Set = Set;
          let tmp15 = new.target;
          let tmp16 = new.target;
          set = new Set(
            tmp13.filter((item) => {
              let tmp = typeof item === "string";
              if (typeof item === "string") {
                tmp = item.length > 0;
              }
              return tmp;
            }),
          );
          items = [];
          let arraySpreadResult = HermesBuiltin.arraySpread(set, 0);
          if (items.length > 0) {
            projectIdsByUser[tmp12] = tmp21;
          }
        }
        continue;
      }
      const obj2 = { projectIdsByUser };
      found = obj2;
    }
  }
  found = projectIdsByUser;
};
prototype["getState"] = function getState() {
  return found;
};
prototype["getPinnedProjectIds"] = function getPinnedProjectIds() {
  let id = AuthenticationStore.getId();
  if (id == null) {
    id = null;
  }
  if (null == id) {
    let tmp3 = closure_2;
  } else {
    tmp3 = found.projectIdsByUser[id];
    if (tmp3 == null) {
      tmp3 = closure_2;
    }
  }
  return tmp3;
};
prototype["isPinned"] = function isPinned(arg0) {
  if (null == arg0) {
    return tmp;
  } else {
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    if (null == id) {
      let obj = closure_2;
    } else {
      obj = found.projectIdsByUser[id];
      if (obj == null) {
        obj = closure_2;
      }
    }
    const hasItem = obj.includes(arg0);
  }
};
ConjurePinnedAppsStore.displayName = "ConjurePinnedAppsStore";
ConjurePinnedAppsStore.persistKey = "ConjurePinnedApps";
const conjurePinnedAppsStore = new ConjurePinnedAppsStore(DispatcherDefault, {
  CONJURE_RAIL_APP_PIN: function handlePin(projectId) {
    projectId = projectId.projectId;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    if (null == id) {
      return false;
    } else {
      items = found.projectIdsByUser[id];
      if (items == null) {
        items = [];
      }
      const hasItem = items.includes(projectId);
      let flag = !hasItem;
      if (!hasItem) {
        const obj = { projectIdsByUser: null };
        const obj2 = {};
        const merged = Object.assign(found.projectIdsByUser);
        const items1 = [];
        items1[HermesBuiltin.arraySpread(tmp4, 0)] = projectId;
        obj2[id] = items1;
        obj.projectIdsByUser = obj2;
        found = obj;
        flag = true;
      }
      return flag;
    }
  },
  CONJURE_RAIL_APP_UNPIN: function handleUnpin(projectId) {
    projectId = projectId.projectId;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    let flag = false;
    if (null != id) {
      flag = false;
      if (null != found.projectIdsByUser[id]) {
        flag = false;
        if (arr.includes(projectId)) {
          found = arr.filter((item) => item !== projectId);
          projectIdsByUser = {};
          const merged = Object.assign(found.projectIdsByUser);
          if (found.length > 0) {
            projectIdsByUser[id] = found;
          } else {
            delete tmp[tmp2];
          }
          found = { projectIdsByUser };
        }
      }
    }
    return flag;
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDelete(projectId) {
    projectId = projectId.projectId;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    let flag = false;
    if (null != id) {
      flag = false;
      if (null != found.projectIdsByUser[id]) {
        flag = false;
        if (arr.includes(projectId)) {
          found = arr.filter((item) => item !== projectId);
          projectIdsByUser = {};
          const merged = Object.assign(found.projectIdsByUser);
          if (found.length > 0) {
            projectIdsByUser[id] = found;
          } else {
            delete tmp[tmp2];
          }
          found = { projectIdsByUser };
        }
      }
    }
    return flag;
  },
  CONJURE_PROJECT_UPDATE: handleProjectUpdate,
  CONJURE_PROJECT_UPDATE_SUCCESS: handleProjectUpdate,
  CONNECTION_OPEN: handleAuthChange,
  LOGOUT: handleAuthChange,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/rail/ConjurePinnedAppsStore.tsx");

export default conjurePinnedAppsStore;
