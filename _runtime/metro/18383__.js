// _runtime/metro/18383__.js
import module_18375_mod from "18375__.js";
import module_18384_mod from "18384__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj = { default: module_18375 };
  let tmp3 = obj;
} else {
  tmp3 = module_18375;
}
module_18375 = tmp3;
let module_18384 = module_18384_mod;
if (!module_18384) {
  const obj2 = { default: module_18384 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18384;
}
module_18384 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;
let c3 = 3600000;

export default function addHours(interval, arg1) {
  requiredArgs.default(2, arguments);
  return module_18384.default(interval, module_18375.default(arg1) * c3);
};
export default exports.default;