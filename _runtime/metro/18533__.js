// === Module 18533: ? ===

// Module 18533
import module_18525_mod from "module_18525" /* 18525 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18525 = module_18525_mod;
if (!module_18525) {
  const obj = { default: module_18525 };
  let tmp3 = obj;
} else {
  tmp3 = module_18525;
}
module_18525 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisMinute(arg0) {
  requiredArgs.default(1, arguments);
  return module_18525.default(Date.now(), arg0);
};
export default exports.default;