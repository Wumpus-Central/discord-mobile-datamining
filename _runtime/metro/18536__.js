// === Module 18536: ? ===

// Module 18536
import module_18528_mod from "module_18528" /* 18528 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18528 = module_18528_mod;
if (!module_18528) {
  const obj = { default: module_18528 };
  let tmp3 = obj;
} else {
  tmp3 = module_18528;
}
module_18528 = tmp3;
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
  return module_18528.default(Date.now(), arg0);
};
export default exports.default;