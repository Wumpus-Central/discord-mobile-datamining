// === Module 18414: differenceInCalendarISOWeekYears ===

// Module 18414 (differenceInCalendarISOWeekYears)
import module_18386_mod from "module_18386" /* 18386 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18386 = module_18386_mod;
if (!module_18386) {
  const obj = { default: module_18386 };
  let tmp3 = obj;
} else {
  tmp3 = module_18386;
}
module_18386 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function differenceInCalendarISOWeekYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18386.default(arg0) - module_18386.default(arg1);
};
export default exports.default;