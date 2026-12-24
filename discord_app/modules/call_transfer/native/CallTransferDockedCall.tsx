// discord_app/modules/call_transfer/native/CallTransferDockedCall.tsx
import MobileRTCV2Experiment2 from "../../voice_panel/native/dock/MobileRTCV2Experiment.tsx";
import CallTransferExperiment3 from "../CallTransferExperiment.tsx";
import CallTransferSession from "../CallTransferSession.tsx";
import CallTransferStore from "../CallTransferStore.tsx";

const require = globalThis.__r;

require = fn;
const CallTransferDock = "CallTransferDock";
let items = [...fn(12148).OTHER_DEVICE_CALL_STORES, fn(1456).ApexExperimentStore];
const items1 = [];
items1[HermesBuiltin.arraySpread(items, 0)] = CallTransferStore;
const size = fn(2);
const result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDockedCall.tsx");

export function getDockCandidate(channelId) {
  const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
  let otherDeviceCall = null;
  if (MobileRTCV2Experiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
    otherDeviceCall = CallTransferSession.getOtherDeviceCall(channelId);
    const tmpResult = CallTransferSession;
  }
  return otherDeviceCall;
}
export function getDockedCall(c0) {
  const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
  let tmp4 = null;
  if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
    const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
    const obj2 = { location: CallTransferDock };
    let otherDeviceCall = null;
    if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
      otherDeviceCall = CallTransferSession.getOtherDeviceCall(c0);
      const tmpResult = CallTransferSession;
    }
    tmp4 = otherDeviceCall;
  }
  return tmp4;
}
export const DOCK_STORES = items;
export function useDockedSessionId(channelId) {
  _require = channelId;
  items = [channelId];
  return require("initialize").useStateFromStores(
    items,
    () => {
      const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
      let tmp5 = null;
      if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
        const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
        const obj2 = { location: CallTransferDock };
        let otherDeviceCall = null;
        if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
          otherDeviceCall = CallTransferSession.getOtherDeviceCall(closure_0);
          const tmp2Result = CallTransferSession;
        }
        tmp5 = otherDeviceCall;
      }
      let sessionId;
      if (tmp5 != null) {
        sessionId = tmp5.sessionId;
      }
      if (sessionId == null) {
        sessionId = null;
      }
      return sessionId;
    },
    items,
  );
}
export function useIsHeldElsewhere(channelId) {
  _require = channelId;
  items = [channelId];
  return (
    null !=
    require("initialize").useStateFromStores(
      items,
      () => {
        const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
        let tmp5 = null;
        if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
          const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
          const obj2 = { location: CallTransferDock };
          let otherDeviceCall = null;
          if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
            otherDeviceCall = CallTransferSession.getOtherDeviceCall(closure_0);
            const tmp2Result = CallTransferSession;
          }
          tmp5 = otherDeviceCall;
        }
        let sessionId;
        if (tmp5 != null) {
          sessionId = tmp5.sessionId;
        }
        if (sessionId == null) {
          sessionId = null;
        }
        return sessionId;
      },
      items,
    )
  );
}
export function useRemoteControlsSessionId(channelId) {
  _require = channelId;
  items = [channelId];
  return require("initialize").useStateFromStores(
    items1,
    () => {
      const CallTransferExperiment = CallTransferExperiment3.CallTransferExperiment;
      let tmp5 = null;
      if (CallTransferExperiment.getConfig(obj, CallTransferExperiment3.NO_EXPOSURE).enabled) {
        const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
        const obj2 = { location: CallTransferDock };
        let otherDeviceCall = null;
        if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment3.NO_EXPOSURE).enabled) {
          otherDeviceCall = CallTransferSession.getOtherDeviceCall(closure_0);
          const tmp2Result = CallTransferSession;
        }
        tmp5 = otherDeviceCall;
      }
      let sessionId;
      if (tmp5 != null) {
        sessionId = tmp5.sessionId;
      }
      let tmp8 = null;
      if (null != sessionId) {
        tmp8 = null;
        if (CallTransferStore.supportsRemoteControls(sessionId)) {
          const CallTransferExperiment2 = CallTransferExperiment3.CallTransferExperiment;
          const obj3 = { location: CallTransferDock };
          tmp8 = null;
          if (CallTransferExperiment2.getConfig(obj3, CallTransferExperiment3.NO_EXPOSURE).remoteControls) {
            tmp8 = sessionId;
          }
        }
      }
      return tmp8;
    },
    items,
  );
}
