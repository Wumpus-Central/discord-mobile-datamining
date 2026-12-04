// === Module 18377: ? ===

// Module 18377
import module_18378_mod from "module_18378" /* 18378 */;
import _typeof_mod from "module_18374" /* 18374 */;
import module_18373_mod from "module_18373" /* 18373 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;
import module_18379_mod from "module_18379" /* 18379 */;
import module_18380_mod from "module_18380" /* 18380 */;

let module_18378 = module_18378_mod;
if (!module_18378) {
  const obj = { default: module_18378 };
  let tmp3 = obj;
} else {
  tmp3 = module_18378;
}
module_18378 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  let obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj3 = { default: module_18373 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18373;
}
module_18373 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;
let module_18379 = module_18379_mod;
if (!module_18379) {
  const obj5 = { default: module_18379 };
  let tmp11 = obj5;
} else {
  tmp11 = module_18379;
}
module_18379 = tmp11;
let module_18380 = module_18380_mod;
if (!module_18380) {
  const obj6 = { default: module_18380 };
  let tmp13 = obj6;
} else {
  tmp13 = module_18380;
}
module_18380 = tmp13;

export default function addBusinessDays(arg0, arg1) {
  let diff;
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  let obj2 = module_18378;
  let defaultResult2 = module_18378.default(defaultResult1);
  const defaultResult3 = module_18373.default(arg1);
  if (isNaN(defaultResult3)) {
    const _Date = Date;
    const date = new Date(NaN);
    return date;
  } else {
    let num3 = 1;
    const hours = defaultResult1.getHours();
    if (defaultResult3 < 0) {
      num3 = -1;
    }
    defaultResult1.setDate(defaultResult1.getDate() + 7 * module_18373.default(defaultResult3 / 5));
    const _Math = Math;
    let absolute = Math.abs(defaultResult3 % 5);
    if (absolute > 0) {
      do {
        let setDateResult1 = defaultResult1.setDate(defaultResult1.getDate() + num3);
        diff = absolute;
        if (!module_18378.default(defaultResult1)) {
          diff = absolute - 1;
        }
        absolute = diff;
        obj2 = module_18378;
      } while (diff > 0);
    }
    if (defaultResult2) {
      defaultResult2 = obj2.default(defaultResult1);
    }
    if (defaultResult2) {
      defaultResult2 = 0 !== defaultResult3;
    }
    if (defaultResult2) {
      if (module_18380.default(defaultResult1)) {
        let num6 = -1;
        if (num3 < 0) {
          num6 = 2;
        }
        defaultResult1.setDate(defaultResult1.getDate() + num6);
        const date1 = defaultResult1.getDate();
      }
      if (module_18379.default(defaultResult1)) {
        let num7 = -2;
        if (num3 < 0) {
          num7 = 1;
        }
        defaultResult1.setDate(defaultResult1.getDate() + num7);
        const date2 = defaultResult1.getDate();
      }
    }
    defaultResult1.setHours(hours);
    return defaultResult1;
  }
};
export default exports.default;