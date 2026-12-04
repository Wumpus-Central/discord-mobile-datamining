// === Module 18597: ? ===

// Module 18597
import module_18589_mod from "module_18589" /* 18589 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18589 = module_18589_mod;
if (!module_18589) {
  const obj = { default: module_18589 };
  let tmp3 = obj;
} else {
  tmp3 = module_18589;
}
module_18589 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisMinute(arg0) {
  requiredArgs.default(1, arguments);
  return module_18589.default(Date.now(), arg0);
};
export default exports.default;