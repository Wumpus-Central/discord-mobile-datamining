// === Module 18538: ? ===

// Module 18538
import module_18530_mod from "module_18530" /* 18530 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18530 = module_18530_mod;
if (!module_18530) {
  const obj = { default: module_18530 };
  let tmp3 = obj;
} else {
  tmp3 = module_18530;
}
module_18530 = tmp3;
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
  return module_18530.default(arg0, Date.now());
};
export default exports.default;