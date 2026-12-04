// === Module 18604: ? ===

// Module 18604
import module_18409_mod from "module_18409" /* 18409 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18409 = module_18409_mod;
if (!module_18409) {
  const obj = { default: module_18409 };
  let tmp3 = obj;
} else {
  tmp3 = module_18409;
}
module_18409 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isToday(arg0) {
  requiredArgs.default(1, arguments);
  return module_18409.default(arg0, Date.now());
};
export default exports.default;