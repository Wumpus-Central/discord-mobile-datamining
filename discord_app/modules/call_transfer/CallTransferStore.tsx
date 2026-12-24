// discord_app/modules/call_transfer/CallTransferStore.tsx
import apply from "../../../_runtime/00012_apply.js";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import CallTransferTypes from "CallTransferTypes.tsx";

require = fn;
function reset() {}
const Store = initializeDefault.Store;
class CallTransferStore extends Store {}
const prototype = CallTransferStore.prototype;
prototype["getDeviceInfo"] = function getDeviceInfo(arg0) {
  let info;
  if (obj3[arg0] != null) {
    info = tmp.info;
  }
  return info;
};
prototype["supportsRemoteControls"] = function supportsRemoteControls(sessionId) {
  let flag;
  if (obj3[sessionId] != null) {
    flag = tmp.remoteControls;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
};
prototype["isMicUnavailable"] = function isMicUnavailable(c1) {
  let flag;
  if (obj3[c1] != null) {
    flag = tmp.micUnavailable;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
};
CallTransferStore.displayName = "CallTransferStore";
const callTransferStore = new CallTransferStore(DispatcherDefault, {
  CONNECTION_OPEN: reset,
  LOGOUT: reset,
  REMOTE_COMMAND_RECEIVED: function handleRemoteCommandReceived(payload) {
    payload = payload.payload;
    const from_session_id = payload.from_session_id;
    if (payload.type !== CallTransferTypes.CallTransferCommandTypes.DEVICE_INFO_STATE) {
      return false;
    } else {
      ({ platform, form_factor } = payload);
      const TRANSFER_DEVICE_PLATFORMS = CallTransferTypes.TRANSFER_DEVICE_PLATFORMS;
      let tmp3 = null;
      if (TRANSFER_DEVICE_PLATFORMS.includes(platform)) {
        const TRANSFER_DEVICE_FORM_FACTORS = CallTransferTypes.TRANSFER_DEVICE_FORM_FACTORS;
        tmp3 = null;
        if (TRANSFER_DEVICE_FORM_FACTORS.includes(form_factor)) {
          const obj = { platform, formFactor: form_factor, name: null };
          let trimmed = null;
          if (typeof payload.name === "string") {
            trimmed = null;
            if ("" !== str.trim()) {
              trimmed = str.trim();
            }
          }
          obj.name = trimmed;
          tmp3 = obj;
        }
      }
      if (null == tmp3) {
        return false;
      } else {
        const obj2 = {
          info: tmp3,
          remoteControls: true === payload.remote_controls,
          micUnavailable: true === payload.mic_unavailable,
        };
        if (tmpResult.isEqual(obj3[from_session_id], obj2)) {
          return false;
        } else {
          obj3 = {};
          const merged = Object.assign(obj3);
          obj3[from_session_id] = obj2;
        }
        tmpResult = apply;
      }
    }
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferStore.tsx");

export default callTransferStore;
