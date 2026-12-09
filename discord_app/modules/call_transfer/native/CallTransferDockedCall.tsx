// discord_app/modules/call_transfer/native/CallTransferDockedCall.tsx
import ApexExperiment from "../../experiments/apex/index.tsx";
import MobileRTCV2Experiment2 from "../../voice_panel/native/dock/MobileRTCV2Experiment.tsx";
import CallTransferExperiment2 from "../CallTransferExperiment.tsx";
import CallTransferSession from "../CallTransferSession.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const CallTransferDock = "CallTransferDock";
let items = [...CallTransferSession.OTHER_DEVICE_CALL_STORES, ApexExperiment.ApexExperimentStore];
const result = size.fileFinishedImporting("modules/call_transfer/native/CallTransferDockedCall.tsx");

export function getDockCandidate(channelId) {
  const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
  let otherDeviceCall = null;
  if (MobileRTCV2Experiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
    otherDeviceCall = CallTransferSession.getOtherDeviceCall(channelId);
    const tmpResult = CallTransferSession;
  }
  return otherDeviceCall;
}
export function getDockedCall(c0) {
  const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
  let tmp4 = null;
  if (CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
    const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
    const obj2 = { location: CallTransferDock };
    let otherDeviceCall = null;
    if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment2.NO_EXPOSURE).enabled) {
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
      const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
      let tmp5 = null;
      if (CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
        const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
        const obj2 = { location: CallTransferDock };
        let otherDeviceCall = null;
        if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment2.NO_EXPOSURE).enabled) {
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
        const CallTransferExperiment = CallTransferExperiment2.CallTransferExperiment;
        let tmp5 = null;
        if (CallTransferExperiment.getConfig(obj, CallTransferExperiment2.NO_EXPOSURE).enabled) {
          const MobileRTCV2Experiment = MobileRTCV2Experiment2.MobileRTCV2Experiment;
          const obj2 = { location: CallTransferDock };
          let otherDeviceCall = null;
          if (MobileRTCV2Experiment.getConfig(obj2, CallTransferExperiment2.NO_EXPOSURE).enabled) {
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
