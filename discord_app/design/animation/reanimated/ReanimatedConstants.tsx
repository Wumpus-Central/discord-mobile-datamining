// === Module 5867: ReanimatedConstants ===

// Module 5867 (ReanimatedConstants)
import _mod1661 from "module_1661" /* 1661 */;
import size from "module_2" /* 2 */;

const obj = { duration: 1, reduceMotion: _mod1661.ReduceMotion.Always };
const obj2 = {};
const merged = Object.assign(obj);
obj2.reduceMotion = undefined;
const result = size.fileFinishedImporting("design/animation/reanimated/ReanimatedConstants.tsx");

export const CONFIG_NEVER_ANIMATE = obj;
export const CONFIG_NEVER_ANIMATE_TIMING = obj2;