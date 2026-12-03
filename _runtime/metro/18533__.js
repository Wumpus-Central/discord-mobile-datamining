// _runtime/metro/18533__.js
import module_18525_mod from "18525__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18525 = module_18525_mod;
if (!module_18525) {
  const obj = { default: module_18525 };
  let tmp3 = obj;
} else {
  tmp3 = module_18525;
}
module_18525 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisMinute(arg0) {
  requiredArgs.default(1, arguments);
  return module_18525.default(Date.now(), arg0);
};
export default exports.default;