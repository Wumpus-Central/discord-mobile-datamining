// discord_app/modules/conjure/presence/ConjurePreviewPresenceStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import _modDef1348 from "../../../../_runtime/metro/01348__.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

function findLatestLocal(arg0) {
  if (null == arg0) {
    return null;
  } else {
    let tmp = null;
    const values = map.values();
    for (const item10012 of values) {
      let tmp7 = item10012.applicationId === arg0;
      if (tmp7) {
        let tmp9 = null == tmp;
        if (!tmp9) {
          tmp9 = tmp6.updatedAt >= tmp.updatedAt;
        }
        tmp7 = tmp9;
      }
      if (tmp7) {
        tmp = item10012;
      }
      continue;
    }
    return tmp;
  }
}
let closure_3 = Object.freeze([]);
const map = new Map();
const map1 = new Map();
const Store = initializeDefault.Store;
class ConjurePreviewPresenceStore extends Store {}
const prototype = ConjurePreviewPresenceStore.prototype;
prototype["getLocalActivity"] = function getLocalActivity(arg0) {
  const tmp = findLatestLocal(arg0);
  let activity;
  if (tmp != null) {
    activity = tmp.activity;
  }
  if (activity == null) {
    activity = null;
  }
  return activity;
};
prototype["getLocalUpdatedAt"] = function getLocalUpdatedAt(arg0) {
  const tmp = findLatestLocal(arg0);
  let num;
  if (tmp != null) {
    num = tmp.updatedAt;
  }
  if (num == null) {
    num = 0;
  }
  return num;
};
prototype["getRemoteEntries"] = function getRemoteEntries(projectId) {
  value = map1.get(projectId);
  if (value == null) {
    value = closure_3;
  }
  return value;
};
ConjurePreviewPresenceStore.displayName = "ConjurePreviewPresenceStore";
const conjurePreviewPresenceStore = new ConjurePreviewPresenceStore(DispatcherDefault, {
  CONJURE_PREVIEW_ACTIVITY_UPDATE: function handlePreviewActivityUpdate(arg0) {
    ({ socketId, applicationId, activity } = arg0);
    if (null != activity) {
      if (null != applicationId) {
        value = map.get(socketId);
        let flag = null == value || value.applicationId !== applicationId;
        if (!flag) {
          flag = !_modDef1348(value.activity, activity);
        }
        if (flag) {
          const obj = { applicationId, frameId: tmp, activity, updatedAt: null };
          const _Date = Date;
          obj.updatedAt = Date.now();
          const result = map.set(socketId, obj);
          flag = true;
        }
        return flag;
      }
    }
    return map.delete(socketId);
  },
  CONJURE_PREVIEW_ACTIVITIES_SET: function handlePreviewActivitiesSet(arg0) {
    ({ projectId, entries } = arg0);
    value = map1.get(projectId);
    if (value == null) {
      value = closure_3;
    }
    const tmp2 = _modDef1348(value, entries);
    let flag = !tmp2;
    if (!tmp2) {
      if (0 === entries.length) {
        map1.delete(projectId);
        flag = true;
      } else {
        const result = map1.set(projectId, entries);
        flag = true;
      }
    }
    return flag;
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(connState) {
    let deleteResult = "open" !== connState.connState;
    if (deleteResult) {
      deleteResult = map1.delete(tmp);
    }
    return deleteResult;
  },
  RPC_APP_DISCONNECTED: function handleRpcAppDisconnected(socketId) {
    return map.delete(socketId.socketId);
  },
  FRAME_STOP: function handleFrameStop(frameId) {
    frameId = frameId.frameId;
    let flag = false;
    while (tmp3 !== undefined) {
      let tmp6 = _slicedToArray(tmp4, 2);
      [tmp7, tmp8] = tmp6;
      if (null != frameId) {
        let tmp10 = tmp8.frameId === frameId;
      } else {
        tmp10 = tmp8.applicationId === tmp;
      }
      if (tmp10) {
        let deleteResult = map.delete(tmp7);
        flag = true;
      }
      continue;
    }
    return flag;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== map.size;
    if (!flag) {
      flag = 0 !== map1.size;
    }
    if (flag) {
      map.clear();
      map1.clear();
      flag = true;
    }
    return flag;
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/presence/ConjurePreviewPresenceStore.tsx");

export default conjurePreviewPresenceStore;
