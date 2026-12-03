// === Module 18427: ? ===

// Module 18427
import module_18423_mod from "module_18423" /* 18423 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18423 = module_18423_mod;
if (!module_18423) {
  const obj = { default: module_18423 };
  let tmp3 = obj;
} else {
  tmp3 = module_18423;
}
module_18423 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function formatDistanceToNow(arg0, arg1) {
  requiredArgs.default(1, arguments);
  return module_18423.default(arg0, Date.now(), arg1);
};
export default exports.default;