// === Module 18344: differenceInBusinessDays ===

// Module 18344 (differenceInBusinessDays)
import module_18308_mod from "module_18308" /* 18308 */;
import differenceInCalendarDays_mod from "differenceInCalendarDays" /* 18326 */;
import module_18345_mod from "module_18345" /* 18345 */;
import module_18346_mod from "module_18346" /* 18346 */;
import module_18314_mod from "module_18314" /* 18314 */;
import _typeof_mod from "module_18310" /* 18310 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;
import module_18309_mod from "module_18309" /* 18309 */;

let module_18308 = module_18308_mod;
if (!module_18308) {
  const obj = { default: module_18308 };
  let tmp3 = obj;
} else {
  tmp3 = module_18308;
}
module_18308 = tmp3;
let differenceInCalendarDays = differenceInCalendarDays_mod;
if (!differenceInCalendarDays) {
  const obj2 = { default: differenceInCalendarDays };
  let tmp5 = obj2;
} else {
  tmp5 = differenceInCalendarDays;
}
differenceInCalendarDays = tmp5;
let module_18345 = module_18345_mod;
if (!module_18345) {
  const obj3 = { default: module_18345 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18345;
}
module_18345 = tmp7;
let module_18346 = module_18346_mod;
if (!module_18346) {
  const obj4 = { default: module_18346 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18346;
}
module_18346 = tmp9;
let module_18314 = module_18314_mod;
if (!module_18314) {
  const obj5 = { default: module_18314 };
  let tmp11 = obj5;
} else {
  tmp11 = module_18314;
}
module_18314 = tmp11;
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
let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj8 = { default: module_18309 };
  let tmp17 = obj8;
} else {
  tmp17 = module_18309;
}
module_18309 = tmp17;

export default function differenceInBusinessDays(arg0, arg1) {
  let defaultResult6;
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const defaultResult2 = _typeof.default(arg1);
  if (module_18346.default(defaultResult1)) {
    if (module_18346.default(defaultResult2)) {
      const defaultResult3 = differenceInCalendarDays.default(defaultResult1, defaultResult2);
      let num2 = 1;
      if (defaultResult3 < 0) {
        num2 = -1;
      }
      const defaultResult4 = module_18309.default(defaultResult3 / 7);
      const result = 5 * defaultResult4;
      let defaultResult5 = module_18308.default(defaultResult2, 7 * defaultResult4);
      let sum = result;
      let tmp13 = result;
      if (!module_18345.default(defaultResult1, defaultResult5)) {
        do {
          let num5 = 0;
          if (!module_18314.default(defaultResult5)) {
            num5 = num2;
          }
          sum = sum + num5;
          defaultResult6 = module_18308.default(defaultResult5, num2);
          defaultResult5 = defaultResult6;
          tmp13 = sum;
        } while (!module_18345.default(defaultResult1, defaultResult6));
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