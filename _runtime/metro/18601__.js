// === Module 18601: ? ===

// Module 18601
import module_18593_mod from "module_18593" /* 18593 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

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