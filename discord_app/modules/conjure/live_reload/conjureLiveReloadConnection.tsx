// === Module 11077: conjureLiveReloadConnection ===

// Module 11077 (conjureLiveReloadConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 8001 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/live_reload/conjureLiveReloadConnection.tsx");

export const liveReloadFrameHandlers = {
  live_reload(enabled, projectId) {
    const obj3 = { type: "CONJURE_LIVE_RELOAD_SET", projectId: projectId.projectId, enabled: enabled.enabled, error: null, phase: null, step: null, background: null };
    let error = enabled.error;
    if (error == null) {
      error = null;
    }
    obj3.error = error;
    ({ phase: obj2.phase, step } = enabled);
    if (step == null) {
      step = null;
    }
    obj3.step = step;
    obj3.background = true === enabled.background;
    DispatcherDefault.dispatch(obj3);
  }
};
export function sendLiveReload(projectId, flag) {
  const conjureSocket = conjureProjectSockets.getConjureSocket(projectId);
  try {
    if (null == conjureSocket) {
      const _Error = Error;
      const error = new Error("Not connected");
      throw error;
    } else {
      conjureSocket.sendLiveReload(flag);
      return true;
    }
  } catch (err) {
    return false;
  }
}