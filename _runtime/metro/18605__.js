// === Module 18605: ? ===

// Module 18605
import module_18372_mod from "module_18372" /* 18372 */;
import module_18409_mod from "module_18409" /* 18409 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18372 = module_18372_mod;
if (!module_18372) {
  const obj = { default: module_18372 };
  let tmp3 = obj;
} else {
  tmp3 = module_18372;
}
module_18372 = tmp3;
let module_18409 = module_18409_mod;
if (!module_18409) {
  const obj2 = { default: module_18409 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18409;
}
module_18409 = tmp5;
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
  return module_18409.default(arg0, module_18372.default(Date.now(), 1));
};
export default exports.default;