// === Module 18455: ? ===

// Module 18455
import module_18454_mod from "module_18454" /* 18454 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18454 = module_18454_mod;
if (!module_18454) {
  const obj = { default: module_18454 };
  let tmp3 = obj;
} else {
  tmp3 = module_18454;
}
module_18454 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function getUnixTime(arg0) {
  requiredArgs.default(1, arguments);
  return Math.floor(module_18454.default(arg0) / 1000);
};
export default exports.default;