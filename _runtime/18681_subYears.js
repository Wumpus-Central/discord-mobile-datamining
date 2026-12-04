// _runtime/18681_subYears.js
import module_18375_mod from "metro/18375__.js";
import module_18399_mod from "metro/18399__.js";
import requiredArgs_mod from "18377_requiredArgs.js";

let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj = { default: module_18375 };
  let tmp3 = obj;
} else {
  tmp3 = module_18375;
}
module_18375 = tmp3;
let module_18399 = module_18399_mod;
if (!module_18399) {
  const obj2 = { default: module_18399 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18399;
}
module_18399 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function subYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18399.default(arg0, -module_18375.default(arg1));
};
export default exports.default;