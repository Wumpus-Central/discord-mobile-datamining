// === Module 18519: ? ===

// Module 18519
import module_18518_mod from "module_18518" /* 18518 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18518 = module_18518_mod;
if (!module_18518) {
  const obj = { default: module_18518 };
  let tmp3 = obj;
} else {
  tmp3 = module_18518;
}
module_18518 = tmp3;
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
  return Math.floor(module_18518.default(arg0) / 1000);
};
export default exports.default;