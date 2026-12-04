// _runtime/18426_subISOWeekYears.js
import module_18385_mod from "metro/18385__.js";
import requiredArgs_mod from "18377_requiredArgs.js";
import module_18375_mod from "metro/18375__.js";

let module_18385 = module_18385_mod;
if (!module_18385) {
  const obj = { default: module_18385 };
  let tmp3 = obj;
} else {
  tmp3 = module_18385;
}
module_18385 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj3 = { default: module_18375 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18375;
}
module_18375 = tmp7;

export default function subISOWeekYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18385.default(arg0, -module_18375.default(arg1));
};
export default exports.default;