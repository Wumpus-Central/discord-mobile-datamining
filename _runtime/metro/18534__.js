// _runtime/metro/18534__.js
import module_18526_mod from "18526__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18526 = module_18526_mod;
if (!module_18526) {
  const obj = { default: module_18526 };
  let tmp3 = obj;
} else {
  tmp3 = module_18526;
}
module_18526 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisMonth(arg0) {
  requiredArgs.default(1, arguments);
  return module_18526.default(Date.now(), arg0);
};
export default exports.default;