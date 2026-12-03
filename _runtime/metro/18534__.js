// === Module 18534: ? ===

// Module 18534
import module_18526_mod from "module_18526" /* 18526 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18526 = module_18526_mod;
if (!module_18526) {
  const obj = { default: module_18526 };
  let tmp3 = obj;
} else {
  tmp3 = module_18526;
}
module_18526 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisMonth(arg0) {
  requiredArgs.default(1, arguments);
  return module_18526.default(Date.now(), arg0);
};
export default exports.default;