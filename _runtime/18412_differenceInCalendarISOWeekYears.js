// _runtime/18412_differenceInCalendarISOWeekYears.js
import module_18384_mod from "metro/18384__.js";
import requiredArgs_mod from "18375_requiredArgs.js";

let module_18384 = module_18384_mod;
if (!module_18384) {
  const obj = { default: module_18384 };
  let tmp3 = obj;
} else {
  tmp3 = module_18384;
}
module_18384 = tmp3;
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
  return module_18384.default(arg0) - module_18384.default(arg1);
};
export default exports.default;