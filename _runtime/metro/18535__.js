// _runtime/metro/18535__.js
import module_18527_mod from "18527__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let module_18527 = module_18527_mod;
if (!module_18527) {
  const obj = { default: module_18527 };
  let tmp3 = obj;
} else {
  tmp3 = module_18527;
}
module_18527 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisQuarter(arg0) {
  requiredArgs.default(1, arguments);
  return module_18527.default(Date.now(), arg0);
};
export default exports.default;