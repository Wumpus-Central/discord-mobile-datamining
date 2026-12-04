// _runtime/18678_subQuarters.js
import module_18375_mod from "metro/18375__.js";
import module_18396_mod from "metro/18396__.js";
import requiredArgs_mod from "18377_requiredArgs.js";

let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj = { default: module_18375 };
  let tmp3 = obj;
} else {
  tmp3 = module_18375;
}
module_18375 = tmp3;
let module_18396 = module_18396_mod;
if (!module_18396) {
  const obj2 = { default: module_18396 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18396;
}
module_18396 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function subQuarters(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18396.default(arg0, -module_18375.default(arg1));
};
export default exports.default;