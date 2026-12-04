// _runtime/18424_subISOWeekYears.js
import module_18383_mod from "metro/18383__.js";
import requiredArgs_mod from "18375_requiredArgs.js";
import module_18373_mod from "metro/18373__.js";

let module_18383 = module_18383_mod;
if (!module_18383) {
  const obj = { default: module_18383 };
  let tmp3 = obj;
} else {
  tmp3 = module_18383;
}
module_18383 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj3 = { default: module_18373 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18373;
}
module_18373 = tmp7;

export default function subISOWeekYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18383.default(arg0, -module_18373.default(arg1));
};
export default exports.default;