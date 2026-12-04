// === Module 18493: ? ===

// Module 18493
import module_18489_mod from "module_18489" /* 18489 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18489 = module_18489_mod;
if (!module_18489) {
  const obj = { default: module_18489 };
  let tmp3 = obj;
} else {
  tmp3 = module_18489;
}
module_18489 = tmp3;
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
  return module_18489.default(arg0, Date.now(), arg1);
};
export default exports.default;