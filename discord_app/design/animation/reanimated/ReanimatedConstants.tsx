// === Module 5935: ReanimatedConstants ===

// Module 5935 (ReanimatedConstants)
import _mod1662 from "module_1662" /* 1662 */;
import size from "module_2" /* 2 */;

const obj = { duration: 1, reduceMotion: _mod1662.ReduceMotion.Always };
const obj2 = {};
const merged = Object.assign(obj);
obj2.reduceMotion = undefined;
const result = size.fileFinishedImporting("design/animation/reanimated/ReanimatedConstants.tsx");

export const CONFIG_NEVER_ANIMATE = obj;
export const CONFIG_NEVER_ANIMATE_TIMING = obj2;