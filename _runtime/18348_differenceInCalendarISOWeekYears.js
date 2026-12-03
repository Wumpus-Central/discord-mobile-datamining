// _runtime/18348_differenceInCalendarISOWeekYears.js
import module_18320_mod from "metro/18320__.js";
import requiredArgs_mod from "18311_requiredArgs.js";

let module_18320 = module_18320_mod;
if (!module_18320) {
  const obj = { default: module_18320 };
  let tmp3 = obj;
} else {
  tmp3 = module_18320;
}
module_18320 = tmp3;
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
  return module_18320.default(arg0) - module_18320.default(arg1);
};
export default exports.default;