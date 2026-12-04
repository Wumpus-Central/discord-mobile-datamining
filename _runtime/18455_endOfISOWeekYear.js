// === Module 18455: endOfISOWeekYear ===

// Module 18455 (endOfISOWeekYear)
import module_18386_mod from "module_18386" /* 18386 */;
import startOfISOWeek_mod from "startOfISOWeek" /* 18387 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18386 = module_18386_mod;
if (!module_18386) {
  const obj = { default: module_18386 };
  let tmp3 = obj;
} else {
  tmp3 = module_18386;
}
module_18386 = tmp3;
let startOfISOWeek = startOfISOWeek_mod;
if (!startOfISOWeek) {
  const obj2 = { default: startOfISOWeek };
  let tmp5 = obj2;
} else {
  tmp5 = startOfISOWeek;
}
startOfISOWeek = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function endOfISOWeekYear(arg0) {
  requiredArgs.default(1, arguments);
  const date = new Date(0);
  date.setFullYear(module_18386.default(arg0) + 1, 0, 4);
  date.setHours(0, 0, 0, 0);
  const defaultResult2 = startOfISOWeek.default(date);
  defaultResult2.setMilliseconds(defaultResult2.getMilliseconds() - 1);
  return defaultResult2;
};
export default exports.default;