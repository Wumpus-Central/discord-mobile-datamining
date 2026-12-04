// === Module 1784: cubicBezier ===

// Module 1784 (cubicBezier)
import CubicBezierEasing from "CubicBezierEasing" /* 1785 */;
import StepsEasing from "StepsEasing" /* 1786 */;
import _mod1787 from "module_1787" /* 1787 */;


export function cubicBezier(items, y1, x2, y2) {
  const cubicBezierEasing = new CubicBezierEasing.CubicBezierEasing(items, y1, x2, y2);
  return cubicBezierEasing;
}
export function steps(stepsNumber) {
  let str = arg1;
  if (arg1 === undefined) {
    str = "jump-end";
  }
  const stepsEasing = new StepsEasing.StepsEasing(stepsNumber, str);
  return stepsEasing;
}
export function linear() {
  items = [...arguments];
  const linearEasing = new _mod1787.LinearEasing(items);
  return linearEasing;
}
export const CubicBezierEasing = CubicBezierEasing.CubicBezierEasing;
export const LinearEasing = _mod1787.LinearEasing;
export const StepsEasing = StepsEasing.StepsEasing;