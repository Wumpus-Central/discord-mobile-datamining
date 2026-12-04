// _runtime/metro/18606__.js
import module_18411_mod from "18411__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18411 = module_18411_mod;
if (!module_18411) {
  const obj = { default: module_18411 };
  let tmp3 = obj;
} else {
  tmp3 = module_18411;
}
module_18411 = tmp3;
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
  return module_18411.default(arg0, Date.now());
};
export default exports.default;