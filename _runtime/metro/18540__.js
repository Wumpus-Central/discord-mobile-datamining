// _runtime/metro/18540__.js
import module_18345_mod from "18345__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18345 = module_18345_mod;
if (!module_18345) {
  const obj = { default: module_18345 };
  let tmp3 = obj;
} else {
  tmp3 = module_18345;
}
module_18345 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isToday(arg0) {
  requiredArgs.default(1, arguments);
  return module_18345.default(arg0, Date.now());
};
export default exports.default;