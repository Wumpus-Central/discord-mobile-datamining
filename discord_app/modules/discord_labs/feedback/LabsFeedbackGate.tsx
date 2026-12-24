// === Module 16110: LabsFeedbackGate ===

// Module 16110 (LabsFeedbackGate)
import DurationsDefault from "Durations" /* 1088 */;
import isLabsFeedbackBypassEnabledDefault from "isLabsFeedbackBypassEnabled" /* 16109 */;
import LabsFeedbackTypes from "LabsFeedbackTypes" /* 16111 */;

require = fn;
const result = 7 * DurationsDefault.Millis.DAY;
let c3 = result;
const result1 = 7 * DurationsDefault.Millis.DAY;
const size = fn(2);
const result2 = size.fileFinishedImporting("modules/discord_labs/feedback/LabsFeedbackGate.tsx");

export const ACTIVE_PROMPT_COOLDOWN_MS = result;
export const POST_DISABLE_MIN_ON_MS = DurationsDefault.Millis.DAY;
export const CHECK_IN_MIN_ON_MS = result1;
export function getPromptKey(labId, promptVersion, surface) {
  return "" + labId + ":" + promptVersion + ":" + surface;
}
export function hasBeenOnFor(arg0, arg1, arg2) {
  let tmp = isLabsFeedbackBypassEnabledDefault();
  if (!tmp) {
    let tmp4 = null != arg0;
    if (tmp4) {
      tmp4 = arg2 - arg0 > arg1;
    }
    tmp = tmp4;
  }
  return tmp;
}
export function canShowPrompt(lastActivePromptAt, arg1, arg2) {
  ({ labId, promptVersion, surface } = arg1);
  let tmp2 = isLabsFeedbackBypassEnabledDefault();
  if (!tmp2) {
    const isActiveSurfaceResult = LabsFeedbackTypes.isActiveSurface(surface);
    let tmp5 = !isActiveSurfaceResult;
    if (isActiveSurfaceResult) {
      const _HermesInternal = HermesInternal;
      let tmp12 = null == lastActivePromptAt.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
      if (tmp12) {
        let tmp13 = null == lastActivePromptAt.lastActivePromptAt;
        if (!tmp13) {
          tmp13 = arg2 - lastActivePromptAt.lastActivePromptAt >= result;
        }
        tmp12 = tmp13;
      }
      tmp5 = tmp12;
    }
    tmp2 = tmp5;
  }
  return tmp2;
}
export function pickPrompt(arg0, arr, arg2) {
  closure_0 = arg0;
  closure_1 = arg2;
  items = [
    ...arr.filter((item) => {
      ({ labId, promptVersion, surface } = item);
      let tmp4 = isLabsFeedbackBypassEnabledDefault();
      if (!tmp4) {
        const isActiveSurfaceResult = LabsFeedbackTypes.isActiveSurface(surface);
        let tmp7 = !isActiveSurfaceResult;
        if (isActiveSurfaceResult) {
          const _HermesInternal = HermesInternal;
          let tmp13 = null == closure_0.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
          if (tmp13) {
            let tmp14 = null == closure_0.lastActivePromptAt;
            if (!tmp14) {
              tmp14 = closure_1 - closure_0.lastActivePromptAt >= result;
            }
            tmp13 = tmp14;
          }
          tmp7 = tmp13;
        }
        tmp4 = tmp7;
      }
      return tmp4;
    })
  ];
  let first = items.sort((surface, surface2) => {
    const prop = closure_0(dependencyMap[2]).ACTIVE_SURFACES_BY_PRIORITY;
    const index = prop.indexOf(surface.surface);
    let num = -1;
    let num2 = -1;
    if (-1 !== index) {
      num2 = index;
    }
    const prop1 = closure_0(dependencyMap[2]).ACTIVE_SURFACES_BY_PRIORITY;
    const index1 = prop1.indexOf(surface2.surface);
    if (num !== index1) {
      num = index1;
    }
    return num2 - num;
  })[0];
  if (first == null) {
    first = null;
  }
  return first;
}