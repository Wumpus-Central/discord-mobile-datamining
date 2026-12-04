// === Module 18430: differenceInQuarters ===

// Module 18430 (differenceInQuarters)
import _mod18422 from "module_18422" /* 18422 */;
import differenceInMonths_mod from "differenceInMonths" /* 18426 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let differenceInMonths = differenceInMonths_mod;
if (!differenceInMonths) {
  const obj = { default: differenceInMonths };
  let tmp3 = obj;
} else {
  tmp3 = differenceInMonths;
}
differenceInMonths = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function differenceInQuarters(arg0, arg1, roundingMethod) {
  requiredArgs.default(2, arguments);
  const result = differenceInMonths.default(arg0, arg1) / 3;
  roundingMethod = undefined;
  if (null != roundingMethod) {
    roundingMethod = roundingMethod.roundingMethod;
  }
  return _mod18422.getRoundingMethod(roundingMethod)(result);
};
export default exports.default;