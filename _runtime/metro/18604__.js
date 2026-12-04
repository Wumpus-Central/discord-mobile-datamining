// === Module 18604: ? ===

// Module 18604
import module_18596_mod from "module_18596" /* 18596 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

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