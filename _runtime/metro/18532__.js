// === Module 18532: ? ===

// Module 18532
import module_18522_mod from "module_18522" /* 18522 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18522 = module_18522_mod;
if (!module_18522) {
  const obj = { default: module_18522 };
  let tmp3 = obj;
} else {
  tmp3 = module_18522;
}
module_18522 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisISOWeek(arg0) {
  requiredArgs.default(1, arguments);
  return module_18522.default(arg0, Date.now());
};
export default exports.default;