// === Module 7836: FrameTraceGrantStore ===

// Module 7836 (FrameTraceGrantStore)
import initializeDefault from "initialize" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;

let c0 = null;
const Store = initializeDefault.Store;
class FrameTraceGrantStore extends Store {
}
const prototype = FrameTraceGrantStore.prototype;
prototype["getGrant"] = function getGrant() {
  let grant = null;
  if (null != _null) {
    const _Date = Date;
    grant = null;
    if (_null.expiresAt > Date.now()) {
      grant = _null.grant;
    }
  }
  return grant;
};
prototype["getExpiresAt"] = function getExpiresAt() {
  let expiresAt = null;
  if (null != _null) {
    expiresAt = _null.expiresAt;
  }
  return expiresAt;
};
const frameTraceGrantStore = new FrameTraceGrantStore(DispatcherDefault, {
  FRAME_TRACE_GRANT_FETCH_SUCCESS: function handleFetchSuccess(grant) {
    c0 = { grant: grant.grant, expiresAt: grant.expiresAt };
  },
  LOGOUT: function handleLogout() {
    if (null == c0) {
      return false;
    } else {
      c0 = null;
    }
  }
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/timing/FrameTraceGrantStore.tsx");

export default frameTraceGrantStore;