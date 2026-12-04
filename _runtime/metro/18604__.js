// _runtime/metro/18604__.js
import module_18596_mod from "18596__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18596 = module_18596_mod;
if (!module_18596) {
  const obj = { default: module_18596 };
  let tmp3 = obj;
} else {
  tmp3 = module_18596;
}
module_18596 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisYear(arg0) {
  requiredArgs.default(1, arguments);
  return module_18596.default(arg0, Date.now());
};
export default exports.default;