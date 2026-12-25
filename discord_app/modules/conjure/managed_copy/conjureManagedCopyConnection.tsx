// discord_app/modules/conjure/managed_copy/conjureManagedCopyConnection.tsx
import DispatcherDefault from "../../../Dispatcher.tsx";
import conjureProjectSockets from "../connection/conjureProjectSockets.tsx";
import ConjureManagedCopyStore from "ConjureManagedCopyStore.tsx";

const require = globalThis.__r;

require = fn;
const map = new Map();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/managed_copy/conjureManagedCopyConnection.tsx");

export const managedCopyFrameHandlers = {
  copy_state(event, projectId) {
    DispatcherDefault.dispatch({ type: "CONJURE_COPY_STATE_SET", projectId: projectId.projectId, event });
  },
  copy_sync(event, projectId) {
    projectId = projectId.projectId;
    value = map.get(projectId);
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value);
      map.delete(projectId);
    }
    DispatcherDefault.dispatch({ type: "CONJURE_COPY_SYNC_SET", projectId, event });
    const obj3 = { type: "CONJURE_COPY_SYNC_SET", projectId, event };
  },
  downstream_updates(event, projectId) {
    DispatcherDefault.dispatch({ type: "CONJURE_DOWNSTREAM_UPDATES_SET", projectId: projectId.projectId, event });
  },
};
export function setConjureDownstreamUpdates(projectId, enabled) {
  closure_0 = enabled;
  const sendOnConjureSocketResult = conjureProjectSockets.sendOnConjureSocket(
    projectId,
    "downstream updates",
    (sendDownstreamUpdates) => sendDownstreamUpdates.sendDownstreamUpdates(closure_0),
  );
  if (sendOnConjureSocketResult) {
    const obj3 = { type: "CONJURE_DOWNSTREAM_UPDATES_REQUEST", projectId, enabled };
    DispatcherDefault.dispatch(obj3);
  }
  return sendOnConjureSocketResult;
}
export function checkConjureCopySync(projectId) {
  _require = projectId;
  if (
    obj.sendOnConjureSocket(projectId, "copy sync check", (sendCheckCopySync) => sendCheckCopySync.sendCheckCopySync())
  ) {
    const obj3 = { type: "CONJURE_COPY_SYNC_CHECK_REQUEST", projectId };
    DispatcherDefault.dispatch(obj3);
    value = map.get(projectId);
    if (null != value) {
      const _clearTimeout = clearTimeout;
      clearTimeout(value);
    }
    const _setTimeout = setTimeout;
    const result = map.set(
      projectId,
      setTimeout(() => {
        map.delete(projectId);
        if (ConjureManagedCopyStore.isCheckingSync(projectId)) {
          const obj2 = { type: "CONJURE_COPY_SYNC_CHECK_UNANSWERED", projectId };
          DispatcherDefault.dispatch(obj2);
        }
      }, 90000),
    );
    return true;
  } else {
    return false;
  }
  obj = require("conjureProjectSockets");
}
export function saveConjureDownstreamUpdates(projectId, enabled) {
  _require = projectId;
  importDefault = enabled;
  let downstreamUpdates = ConjureManagedCopyStore.getDownstreamUpdates(projectId);
  enabled = undefined;
  if (downstreamUpdates != null) {
    enabled = downstreamUpdates.enabled;
  }
  _require = enabled;
  const sendOnConjureSocketResult = require("conjureProjectSockets").sendOnConjureSocket(
    projectId,
    "downstream updates",
    (sendDownstreamUpdates) => sendDownstreamUpdates.sendDownstreamUpdates(closure_0),
  );
  if (sendOnConjureSocketResult) {
    const obj3 = { type: "CONJURE_DOWNSTREAM_UPDATES_REQUEST", projectId, enabled };
    require("Dispatcher").dispatch(obj3);
    let obj2 = require("Dispatcher");
  }
  if (sendOnConjureSocketResult) {
    let _Promise1 = new _Promise((fn) => {
      const projectId = fn;
      function check() {
        const downstreamUpdates = ConjureManagedCopyStore.getDownstreamUpdates(projectId);
        let pending;
        if (downstreamUpdates != null) {
          pending = downstreamUpdates.pending;
        }
        if (true !== pending) {
          let tmp3 = null != downstreamUpdates && null == downstreamUpdates.error;
          if (tmp3) {
            tmp3 = downstreamUpdates.enabled === closure_1;
          }
          const _clearTimeout = clearTimeout;
          clearTimeout(timerId);
          ConjureManagedCopyStore.removeChangeListener(check);
          projectId(tmp3);
        }
      }
      const timerId = setTimeout(() => {
        if (null != enabled) {
          const obj2 = { type: "CONJURE_DOWNSTREAM_UPDATES_UNANSWERED", projectId, enabled: tmp };
          DispatcherDefault.dispatch(obj2);
        }
        clearTimeout(timerId);
        ConjureManagedCopyStore.removeChangeListener(check);
        projectId(false);
      }, 15000);
      ConjureManagedCopyStore.addChangeListener(check);
      let downstreamUpdates = ConjureManagedCopyStore.getDownstreamUpdates(projectId);
      let pending;
      if (downstreamUpdates != null) {
        pending = downstreamUpdates.pending;
      }
      if (true !== pending) {
        let tmp5 = null != downstreamUpdates && null == downstreamUpdates.error;
        if (tmp5) {
          tmp5 = downstreamUpdates.enabled === check;
        }
        let _clearTimeout = clearTimeout;
        clearTimeout(timerId);
        ConjureManagedCopyStore.removeChangeListener(check);
        fn(tmp5);
      }
    });
  } else {
    _Promise1 = _Promise.resolve(false);
  }
  return _Promise1;
}
