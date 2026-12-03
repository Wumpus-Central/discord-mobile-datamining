// === Module 18359: differenceInISOWeekYears ===

// Module 18359 (differenceInISOWeekYears)
import _typeof_mod from "module_18310" /* 18310 */;
import differenceInCalendarISOWeekYears_mod from "differenceInCalendarISOWeekYears" /* 18348 */;
import compareAsc_mod from "compareAsc" /* 18340 */;
import subISOWeekYears_mod from "subISOWeekYears" /* 18360 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let differenceInCalendarISOWeekYears = differenceInCalendarISOWeekYears_mod;
if (!differenceInCalendarISOWeekYears) {
  const obj2 = { default: differenceInCalendarISOWeekYears };
  let tmp5 = obj2;
} else {
  tmp5 = differenceInCalendarISOWeekYears;
}
differenceInCalendarISOWeekYears = tmp5;
let compareAsc = compareAsc_mod;
if (!compareAsc) {
  const obj3 = { default: compareAsc };
  let tmp7 = obj3;
} else {
  tmp7 = compareAsc;
}
compareAsc = tmp7;
let subISOWeekYears = subISOWeekYears_mod;
if (!subISOWeekYears) {
  const obj4 = { default: subISOWeekYears };
  let tmp9 = obj4;
} else {
  tmp9 = subISOWeekYears;
}
subISOWeekYears = tmp9;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj5 = { default: requiredArgs };
  let tmp11 = obj5;
} else {
  tmp11 = requiredArgs;
}
requiredArgs = tmp11;

export default function differenceInISOWeekYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const defaultResult2 = _typeof.default(arg1);
  const defaultResult3 = compareAsc.default(defaultResult1, defaultResult2);
  const absolute = Math.abs(differenceInCalendarISOWeekYears.default(defaultResult1, defaultResult2));
  const result = defaultResult3 * (absolute - Number(compareAsc.default(subISOWeekYears.default(defaultResult1, defaultResult3 * absolute), defaultResult2) === -defaultResult3));
  let num = 0;
  if (0 !== result) {
    num = result;
  }
  return num;
};
export default exports.default;