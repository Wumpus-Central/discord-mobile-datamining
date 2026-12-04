// _runtime/metro/18597__.js
import module_18586_mod from "18586__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18586 = module_18586_mod;
if (!module_18586) {
  const obj = { default: module_18586 };
  let tmp3 = obj;
} else {
  tmp3 = module_18586;
}
module_18586 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisHour(arg0) {
  requiredArgs.default(1, arguments);
  return module_18586.default(Date.now(), arg0);
};
export default exports.default;