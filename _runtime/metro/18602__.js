// === Module 18602: ? ===

// Module 18602
import module_18594_mod from "module_18594" /* 18594 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18594 = module_18594_mod;
if (!module_18594) {
  const obj = { default: module_18594 };
  let tmp3 = obj;
} else {
  tmp3 = module_18594;
}
module_18594 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisSecond(arg0) {
  requiredArgs.default(1, arguments);
  return module_18594.default(Date.now(), arg0);
};
export default exports.default;