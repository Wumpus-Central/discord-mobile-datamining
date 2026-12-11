// discord_app/modules/call_transfer/CallTransferStore.tsx
import apply from "../../../_runtime/00012_apply.js";
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import CallTransferTypes from "CallTransferTypes.tsx";

require = fn;
function reset() {
  set.clear();
}
const set = new Set();
const Store = initializeDefault.Store;
class CallTransferStore extends Store {}
const prototype = CallTransferStore.prototype;
prototype["getDeviceInfo"] = function getDeviceInfo(arg0) {
  return obj2[arg0];
};
prototype["supportsRemoteControls"] = function supportsRemoteControls(channelId) {
  return set.has(channelId);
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
        const isEqualResult = apply.isEqual(obj2[from_session_id], tmp3);
        if (isEqualResult) {
          if (set.has(from_session_id) === tmp12) {
            return false;
          }
        }
        if (!isEqualResult) {
          obj2 = {};
          const merged = Object.assign(obj2);
          obj2[from_session_id] = tmp3;
        }
        if (true === payload.remote_controls) {
          set.add(from_session_id);
        } else {
          set.delete(from_session_id);
        }
        const tmpResult = apply;
      }
    }
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferStore.tsx");

export default callTransferStore;
