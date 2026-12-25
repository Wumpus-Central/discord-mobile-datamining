// === Module 15550: conjurePreviewControlRequests ===

// Module 15550 (conjurePreviewControlRequests)
import size from "module_2" /* 2 */;

const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewControlRequests.tsx");
const obj = { status: "completed", response: null };
const obj2 = { ok: false, results: null };
const items = [{ action: "cdp", ok: false, code: "blocked", message: "stopped by the user", ms: 0 }];
obj2.results = items;
obj.response = obj2;

export const STOPPED_CONTROL_ACK = obj;
export function beginConjureControlRequest(arg0) {
  const abortController = new AbortController();
  const result = arg0.set(arg0, abortController);
  return {
    signal: abortController.signal,
    isStopped() {
      return abortController.signal.aborted;
    },
    finish() {
      if (map.get(closure_0) === abortController) {
        map.delete(closure_0);
      }
    }
  };
}
export function stopConjureControlRequest(id) {
  value = map.get(id);
  if (value != null) {
    value.abort();
  }
  return map.delete(id);
}