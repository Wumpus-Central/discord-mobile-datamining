// === Module 18607: ? ===

// Module 18607
import module_18374_mod from "module_18374" /* 18374 */;
import module_18411_mod from "module_18411" /* 18411 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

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