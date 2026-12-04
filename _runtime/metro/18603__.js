// _runtime/metro/18603__.js
import module_18589_mod from "18589__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18589 = module_18589_mod;
if (!module_18589) {
  const obj = { default: module_18589 };
  let tmp3 = obj;
} else {
  tmp3 = module_18589;
}
module_18589 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisWeek(arg0, arg1) {
  requiredArgs.default(1, arguments);
  return module_18589.default(arg0, Date.now(), arg1);
};
export default exports.default;