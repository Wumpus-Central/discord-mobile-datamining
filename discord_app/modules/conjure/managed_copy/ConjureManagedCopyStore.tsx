// discord_app/modules/conjure/managed_copy/ConjureManagedCopyStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

const map = new Map();
const map1 = new Map();
const map2 = new Map();
const set = new Set();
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
prototype["isCheckingSync"] = function isCheckingSync(projectId) {
  return set.has(projectId);
};
prototype["getManualCheckedAtMs"] = function getManualCheckedAtMs(arg0) {
  value = map3.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
};
prototype["getDownstreamUpdates"] = function getDownstreamUpdates(fn) {
  value = map4.get(fn);
  if (value == null) {
    value = null;
  }
  return value;
};
const conjureManagedCopyStore = new ConjureManagedCopyStore(DispatcherDefault, {
  CONJURE_COPY_STATE_SET: function handleCopyStateSet(arg0) {
    ({ projectId, event } = arg0);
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
    const hasItem = set.has(projectId);
    const at = event.at;
    let tmp3 = null;
    value = map2.get(projectId);
    if (null != at) {
      const _Date = Date;
      const parsed = Date.parse(at);
      const _Number = Number;
      let tmp6 = null;
      if (!Number.isNaN(parsed)) {
        tmp6 = parsed;
      }
      tmp3 = tmp6;
    }
    if ("updating" !== event.status) {
      set.delete(projectId);
      let tmp8 = !hasItem;
      if (hasItem) {
        let tmp9 = "current" !== event.status;
        if (tmp9) {
          tmp9 = "updated" !== event.status;
        }
        tmp8 = tmp9;
      }
      if (!tmp8) {
        tmp8 = null == tmp3;
      }
      if (!tmp8) {
        tmp8 = event.at === value;
      }
      if (!tmp8) {
        const _Date2 = Date;
        const result = map3.set(projectId, Date.now());
      }
    }
    const result1 = map2.set(projectId, event.at);
    const obj3 = { status: event.status, atMs: tmp3, message: null };
    let message = event.message;
    if (message == null) {
      message = null;
    }
    obj3.message = message;
    const result2 = map1.set(projectId, obj3);
  },
  CONJURE_COPY_SYNC_CHECK_REQUEST: function handleCopySyncCheckRequest(projectId) {
    projectId = projectId.projectId;
    const hasItem = set.has(projectId);
    let flag = !hasItem;
    if (!hasItem) {
      set.add(projectId);
      flag = true;
    }
    return flag;
  },
  CONJURE_COPY_SYNC_CHECK_UNANSWERED: function handleCopySyncCheckUnanswered(projectId) {
    return set.delete(projectId.projectId);
  },
  CONJURE_DOWNSTREAM_UPDATES_SET: function handleDownstreamUpdatesSet(arg0) {
    ({ projectId, event } = arg0);
    map.delete(projectId);
    map1.delete(projectId);
    map2.delete(projectId);
    set.delete(projectId);
    map3.delete(projectId);
    const obj = { enabled: event.enabled, pending: false, error: null };
    let error = event.error;
    if (error == null) {
      error = null;
    }
    obj.error = error;
    const result = map4.set(projectId, obj);
  },
  CONJURE_DOWNSTREAM_UPDATES_REQUEST: function handleDownstreamUpdatesRequest(projectId) {
    projectId = projectId.projectId;
    let flag = null != map4.get(projectId);
    if (flag) {
      const obj2 = { enabled: projectId.enabled, pending: true, error: null };
      const result = map4.set(projectId, obj2);
      flag = true;
    }
    return flag;
  },
  CONJURE_DOWNSTREAM_UPDATES_UNANSWERED: function handleDownstreamUpdatesUnanswered(projectId) {
    projectId = projectId.projectId;
    value = map4.get(projectId);
    let pending;
    if (value != null) {
      pending = value.pending;
    }
    let flag = true === pending;
    if (flag) {
      const obj2 = { enabled: projectId.enabled, pending: false, error: null };
      const result = map4.set(projectId, obj2);
      flag = true;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/ConjureManagedCopyStore.tsx");

export default conjureManagedCopyStore;
