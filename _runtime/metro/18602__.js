// _runtime/metro/18602__.js
import module_18594_mod from "18594__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18594 = module_18594_mod;
if (!module_18594) {
  const obj = { default: module_18594 };
  let tmp3 = obj;
} else {
  tmp3 = module_18594;
}
module_18594 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisSecond(arg0) {
  requiredArgs.default(1, arguments);
  return module_18594.default(Date.now(), arg0);
};
export default exports.default;