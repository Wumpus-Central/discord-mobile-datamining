// === Module 18598: ? ===

// Module 18598
import module_18590_mod from "module_18590" /* 18590 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18590 = module_18590_mod;
if (!module_18590) {
  const obj = { default: module_18590 };
  let tmp3 = obj;
} else {
  tmp3 = module_18590;
}
module_18590 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisMonth(arg0) {
  requiredArgs.default(1, arguments);
  return module_18590.default(Date.now(), arg0);
};
export default exports.default;