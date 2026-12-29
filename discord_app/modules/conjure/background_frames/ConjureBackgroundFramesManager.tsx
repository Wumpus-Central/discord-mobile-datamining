// discord_app/modules/conjure/background_frames/ConjureBackgroundFramesManager.tsx
import frameRunsInBackgroundDefault from "../../frames/frameRunsInBackground.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import FramesStore from "../../frames/FramesStore.tsx";
import UnsyncedUserSettingsStore from "../../user_settings/UnsyncedUserSettingsStore.tsx";
import AutomaticLifecycleManager from "../../../lib/AutomaticLifecycleManager.tsx";

const require = fn;
function handleMainFrameBackgroundChange() {
  const mainFrame = FramesStore.getMainFrame();
  if (null != mainFrame) {
    if (mainFrame.intent === FrameIntent.INLINE) {
      if (frameRunsInBackgroundDefault(mainFrame, UnsyncedUserSettingsStore)) {
        let id = mainFrame.id;
      } else if (id === mainFrame.id) {
        (function demoteMainSlotFrame() {
          const self = this;
          const apply = closure_1_9.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(mainFrame.id);
      }
    }
  }
  id = null;
}
let closure_9 = async function _demoteMainSlotFrame(arg0) {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          c2 = 1;
          c3 = 1;
          const obj4 = { value: require("asyncRequireImpl")(paths[6], paths.paths), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        const result = value.demoteStoppedMainSlotConjureFrame(closure_129_0);
        c3 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp12) {
      c3 = tmp;
      throw tmp12;
    }
  }
};
function handleFrameLaunchStart() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_11 = async function _handleFrameLaunchStart(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          ({ applicationId: closure_129_0, frameId: closure_129_1, surface: closure_129_2 } = closure_0);
          c3 = 1;
          c4 = 1;
          return { value: "formatToPlainString", done: true };
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let tmp15 = closure_129_2.type !== closure_130_0(closure_130_2[8]).EmbeddedSurfaceType.MAIN;
            if (!tmp15) {
              tmp15 = closure_130_1(closure_130_2[9])(closure_129_2);
            }
            if (tmp15) {
              c4 = 3;
            } else {
              c3 = 2;
              c4 = 1;
              const obj5 = {
                value: closure_130_0(closure_130_2[7])(closure_130_2[6], closure_130_2.paths),
                done: false,
              };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 !== 2) {
          const result = value.closeBackgroundedConjureAppFrames(closure_129_0, closure_129_1);
        }
        c4 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp22) {
      c4 = tmp;
      throw tmp22;
    }
  }
};
const FrameIntent = fn(5580).FrameIntent;
let c7 = null;
class ConjureBackgroundFramesManager extends tmp2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    obj = { FRAME_LAUNCH_START: handleFrameLaunchStart };
    applyArgumentsResult.actions = obj;
    map = new Map();
    result = map.set(closure_4, handleMainFrameBackgroundChange);
    applyArgumentsResult.stores = result.set(closure_5, handleMainFrameBackgroundChange);
    return applyArgumentsResult;
  }
}
const prototype = ConjureBackgroundFramesManager.prototype;
prototype["_initialize"] = function _initialize() {
  const mainFrame = FramesStore.getMainFrame();
  if (null != mainFrame) {
    if (mainFrame.intent === FrameIntent.INLINE) {
      if (frameRunsInBackgroundDefault(mainFrame, UnsyncedUserSettingsStore)) {
        let id = mainFrame.id;
      } else if (id === mainFrame.id) {
        (function demoteMainSlotFrame() {
          const self = this;
          const apply = closure_1_9.apply;
          if (typeof apply === "unknown") {
            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
          } else {
            applyArgumentsResult = apply(self, arguments);
          }
          return applyArgumentsResult;
        })(mainFrame.id);
      }
    }
  }
  id = null;
};
prototype["_terminate"] = function _terminate() {
  c7 = null;
};
const conjureBackgroundFramesManager = new ConjureBackgroundFramesManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/background_frames/ConjureBackgroundFramesManager.tsx");

export default conjureBackgroundFramesManager;
