// _runtime/metro/18607__.js
import module_18374_mod from "18374__.js";
import module_18411_mod from "18411__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

let module_18374 = module_18374_mod;
if (!module_18374) {
  const obj = { default: module_18374 };
  let tmp3 = obj;
} else {
  tmp3 = module_18374;
}
module_18374 = tmp3;
let module_18411 = module_18411_mod;
if (!module_18411) {
  const obj2 = { default: module_18411 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18411;
}
module_18411 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function isTomorrow(arg0) {
  requiredArgs.default(1, arguments);
  return module_18411.default(arg0, module_18374.default(Date.now(), 1));
};
export default exports.default;