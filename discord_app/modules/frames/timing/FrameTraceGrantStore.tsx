// discord_app/modules/frames/timing/FrameTraceGrantStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

let c0 = null;
const Store = initializeDefault.Store;
class FrameTraceGrantStore extends Store {}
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
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/timing/FrameTraceGrantStore.tsx");

export default frameTraceGrantStore;
