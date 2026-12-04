// === Module 18408: differenceInBusinessDays ===

// Module 18408 (differenceInBusinessDays)
import module_18372_mod from "module_18372" /* 18372 */;
import differenceInCalendarDays_mod from "differenceInCalendarDays" /* 18390 */;
import module_18409_mod from "module_18409" /* 18409 */;
import module_18410_mod from "module_18410" /* 18410 */;
import module_18378_mod from "module_18378" /* 18378 */;
import _typeof_mod from "module_18374" /* 18374 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;
import module_18373_mod from "module_18373" /* 18373 */;

let module_18372 = module_18372_mod;
if (!module_18372) {
  const obj = { default: module_18372 };
  let tmp3 = obj;
} else {
  tmp3 = module_18372;
}
module_18372 = tmp3;
let differenceInCalendarDays = differenceInCalendarDays_mod;
if (!differenceInCalendarDays) {
  const obj2 = { default: differenceInCalendarDays };
  let tmp5 = obj2;
} else {
  tmp5 = differenceInCalendarDays;
}
differenceInCalendarDays = tmp5;
let module_18409 = module_18409_mod;
if (!module_18409) {
  const obj3 = { default: module_18409 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18409;
}
module_18409 = tmp7;
let module_18410 = module_18410_mod;
if (!module_18410) {
  const obj4 = { default: module_18410 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18410;
}
module_18410 = tmp9;
let module_18378 = module_18378_mod;
if (!module_18378) {
  const obj5 = { default: module_18378 };
  let tmp11 = obj5;
} else {
  tmp11 = module_18378;
}
module_18378 = tmp11;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj6 = { default: _typeof };
  let tmp13 = obj6;
} else {
  tmp13 = _typeof;
}
_typeof = tmp13;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj7 = { default: requiredArgs };
  let tmp15 = obj7;
} else {
  tmp15 = requiredArgs;
}
requiredArgs = tmp15;
let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj8 = { default: module_18373 };
  let tmp17 = obj8;
} else {
  tmp17 = module_18373;
}
module_18373 = tmp17;

export default function differenceInBusinessDays(arg0, arg1) {
  let defaultResult6;
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const defaultResult2 = _typeof.default(arg1);
  if (module_18410.default(defaultResult1)) {
    if (module_18410.default(defaultResult2)) {
      const defaultResult3 = differenceInCalendarDays.default(defaultResult1, defaultResult2);
      let num2 = 1;
      if (defaultResult3 < 0) {
        num2 = -1;
      }
      const defaultResult4 = module_18373.default(defaultResult3 / 7);
      const result = 5 * defaultResult4;
      let defaultResult5 = module_18372.default(defaultResult2, 7 * defaultResult4);
      let sum = result;
      let tmp13 = result;
      if (!module_18409.default(defaultResult1, defaultResult5)) {
        do {
          let num5 = 0;
          if (!module_18378.default(defaultResult5)) {
            num5 = num2;
          }
          sum = sum + num5;
          defaultResult6 = module_18372.default(defaultResult5, num2);
          defaultResult5 = defaultResult6;
          tmp13 = sum;
        } while (!module_18409.default(defaultResult1, defaultResult6));
      }
      let num6 = 0;
      if (0 !== tmp13) {
        num6 = tmp13;
      }
      return num6;
    }
  }
  return NaN;
};
export default exports.default;