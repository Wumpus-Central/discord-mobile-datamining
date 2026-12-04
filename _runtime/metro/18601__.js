// _runtime/metro/18601__.js
import module_18593_mod from "18593__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18593 = module_18593_mod;
if (!module_18593) {
  const obj = { default: module_18593 };
  let tmp3 = obj;
} else {
  tmp3 = module_18593;
}
module_18593 = tmp3;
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
  return module_18593.default(Date.now(), arg0);
};
export default exports.default;