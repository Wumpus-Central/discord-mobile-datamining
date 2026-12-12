// === Module 11710: CallTransferDockedCall ===

// Module 11710 (CallTransferDockedCall)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import MobileRTCV2Experiment2 from "MobileRTCV2Experiment" /* 11711 */;
import CallTransferExperiment2 from "CallTransferExperiment" /* 11712 */;
import CallTransferSession from "CallTransferSession" /* 11713 */;
import size from "module_2" /* 2 */;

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
  return require("initialize").useStateFromStores(items, () => {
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
  }, items);
}
export function useIsHeldElsewhere(channelId) {
  _require = channelId;
  items = [channelId];
  return null != require("initialize").useStateFromStores(items, () => {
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
  }, items);
}