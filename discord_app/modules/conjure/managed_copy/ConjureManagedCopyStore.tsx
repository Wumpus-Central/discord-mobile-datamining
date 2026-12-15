// discord_app/modules/conjure/managed_copy/ConjureManagedCopyStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const map4 = new Map();
const Store = initializeDefault.Store;
class ConjureManagedCopyStore extends Store {}
const prototype = ConjureManagedCopyStore.prototype;
prototype["getCopy"] = function getCopy(arg0) {
  value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getLastSync"] = function getLastSync(arg0) {
  value = map1.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getDownstreamUpdates"] = function getDownstreamUpdates(fn) {
  value = map2.get(fn);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getUpstreamUpdate"] = function getUpstreamUpdate(arg0) {
  value = map3.get(arg0);
  let tmp2 = null;
  if (null != value) {
    if (!map4.has(arg0)) {
      tmp2 = value;
    } else {
      tmp2 = null;
    }
  }
  return tmp2;
};
const conjureManagedCopyStore = new ConjureManagedCopyStore(DispatcherDefault, {
  CONJURE_COPY_STATE_SET: function handleCopyStateSet(arg0) {
    ({ projectId, event } = arg0);
    map2.delete(projectId);
    map3.delete(projectId);
    map4.delete(projectId);
    const obj = {
      sourceProjectId: event.source_project_id,
      sourceName: null,
      sourceApplicationId: null,
      updatesPaused: null,
    };
    let source_name = event.source_name;
    if (source_name == null) {
      source_name = null;
    }
    obj.sourceName = source_name;
    let prop = event.source_application_id;
    if (prop == null) {
      prop = null;
    }
    obj.sourceApplicationId = prop;
    obj.updatesPaused = true === event.updates_paused;
    const result = map.set(projectId, obj);
  },
  CONJURE_COPY_SYNC_SET: function handleCopySyncSet(arg0) {
    ({ projectId, event } = arg0);
    const at = event.at;
    let tmp = null;
    if (null != at) {
      const _Date = Date;
      const parsed = Date.parse(at);
      const _Number = Number;
      let tmp4 = null;
      if (!Number.isNaN(parsed)) {
        tmp4 = parsed;
      }
      tmp = tmp4;
    }
    value = map1.get(projectId);
    let lastUpdatedAtMs;
    if (value != null) {
      lastUpdatedAtMs = value.lastUpdatedAtMs;
    }
    if (lastUpdatedAtMs == null) {
      lastUpdatedAtMs = null;
    }
    const last_updated_at = event.last_updated_at;
    let tmp7 = null;
    if (null != last_updated_at) {
      const _Date2 = Date;
      const parsed1 = Date.parse(last_updated_at);
      const _Number2 = Number;
      let tmp10 = null;
      if (!Number.isNaN(parsed1)) {
        tmp10 = parsed1;
      }
      tmp7 = tmp10;
    }
    if (tmp7 == null) {
      if ("updated" === event.status) {
        lastUpdatedAtMs = tmp;
      }
      tmp7 = lastUpdatedAtMs;
    }
    const obj2 = { status: event.status, atMs: tmp, lastUpdatedAtMs: tmp7, message: null };
    let message = event.message;
    if (message == null) {
      message = null;
    }
    obj2.message = message;
    const result = map1.set(projectId, obj2);
  },
  CONJURE_DOWNSTREAM_UPDATES_SET: function handleDownstreamUpdatesSet(arg0) {
    ({ projectId, event } = arg0);
    map.delete(projectId);
    map1.delete(projectId);
    const obj = { enabled: event.enabled, pending: false, error: null };
    let error = event.error;
    if (error == null) {
      error = null;
    }
    obj.error = error;
    const result = map2.set(projectId, obj);
  },
  CONJURE_DOWNSTREAM_UPDATES_REQUEST: function handleDownstreamUpdatesRequest(projectId) {
    projectId = projectId.projectId;
    let flag = null != map2.get(projectId);
    if (flag) {
      const obj2 = { enabled: projectId.enabled, pending: true, error: null };
      const result = map2.set(projectId, obj2);
      flag = true;
    }
    return flag;
  },
  CONJURE_DOWNSTREAM_UPDATES_UNANSWERED: function handleDownstreamUpdatesUnanswered(projectId) {
    projectId = projectId.projectId;
    value = map2.get(projectId);
    let pending;
    if (value != null) {
      pending = value.pending;
    }
    let flag = true === pending;
    if (flag) {
      const obj2 = { enabled: projectId.enabled, pending: false, error: null };
      const result = map2.set(projectId, obj2);
      flag = true;
    }
    return flag;
  },
  CONJURE_UPSTREAM_UPDATE_SET: function handleUpstreamUpdateSet(arg0) {
    ({ projectId, event } = arg0);
    if (event.available) {
      let head = event.head;
      if (head == null) {
        head = null;
      }
      if (map4.get(projectId) !== head) {
        map4.delete(projectId);
      }
      const obj2 = { head, updatedAtMs: null };
      const updated_at = event.updated_at;
      let tmp9 = null;
      if (null != updated_at) {
        const _Date = Date;
        const parsed = Date.parse(updated_at);
        const _Number = Number;
        let tmp12 = null;
        if (!Number.isNaN(parsed)) {
          tmp12 = parsed;
        }
        tmp9 = tmp12;
      }
      obj2.updatedAtMs = tmp9;
      const result = map3.set(projectId, obj2);
    } else {
      map3.delete(projectId);
      map4.delete(projectId);
    }
  },
  CONJURE_UPSTREAM_UPDATE_DISMISS: function handleUpstreamUpdateDismiss(projectId) {
    projectId = projectId.projectId;
    value = map3.get(projectId);
    let flag = null != value;
    if (flag) {
      const result = map4.set(projectId, value.head);
      flag = true;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/ConjureManagedCopyStore.tsx");

export default conjureManagedCopyStore;
export function dismissConjureUpstreamUpdate(projectId) {
  DispatcherDefault.dispatch({ type: "CONJURE_UPSTREAM_UPDATE_DISMISS", projectId });
}
