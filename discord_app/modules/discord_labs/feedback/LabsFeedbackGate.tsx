// === Module 15980: LabsFeedbackGate ===

// Module 15980 (LabsFeedbackGate)
import DurationsDefault from "Durations" /* 1088 */;
import LabsFeedbackTypes from "LabsFeedbackTypes" /* 15981 */;

require = fn;
const result = 7 * DurationsDefault.Millis.DAY;
let c2 = result;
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
  let tmp = null != arg0;
  if (tmp) {
    tmp = arg2 - arg0 > arg1;
  }
  return tmp;
}
export function canShowPrompt(lastActivePromptAt, arg1, arg2) {
  ({ labId, promptVersion, surface } = arg1);
  const isActiveSurfaceResult = LabsFeedbackTypes.isActiveSurface(surface);
  let tmp2 = !isActiveSurfaceResult;
  if (isActiveSurfaceResult) {
    const _HermesInternal = HermesInternal;
    let tmp9 = null == lastActivePromptAt.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
    if (tmp9) {
      let tmp10 = null == lastActivePromptAt.lastActivePromptAt;
      if (!tmp10) {
        tmp10 = arg2 - lastActivePromptAt.lastActivePromptAt >= result;
      }
      tmp9 = tmp10;
    }
    tmp2 = tmp9;
  }
  return tmp2;
}
export function pickPrompt(arg0, arr, arg2) {
  closure_0 = arg0;
  dependencyMap = arg2;
  items = [
    ...arr.filter((item) => {
      ({ labId, promptVersion, surface } = item);
      const isActiveSurfaceResult = LabsFeedbackTypes.isActiveSurface(surface);
      let tmp4 = !isActiveSurfaceResult;
      if (isActiveSurfaceResult) {
        const _HermesInternal = HermesInternal;
        let tmp10 = null == closure_0.promptedAt["" + labId + ":" + promptVersion + ":" + surface];
        if (tmp10) {
          let tmp11 = null == closure_0.lastActivePromptAt;
          if (!tmp11) {
            tmp11 = closure_1 - closure_0.lastActivePromptAt >= result;
          }
          tmp10 = tmp11;
        }
        tmp4 = tmp10;
      }
      return tmp4;
    })
  ];
  let first = items.sort((surface, surface2) => {
    const prop = closure_0(dependencyMap[1]).ACTIVE_SURFACES_BY_PRIORITY;
    const index = prop.indexOf(surface.surface);
    let num = -1;
    let num2 = -1;
    if (-1 !== index) {
      num2 = index;
    }
    const prop1 = closure_0(dependencyMap[1]).ACTIVE_SURFACES_BY_PRIORITY;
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