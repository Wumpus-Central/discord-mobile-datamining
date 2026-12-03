// === Module 18541: ? ===

// Module 18541
import module_18308_mod from "module_18308" /* 18308 */;
import module_18345_mod from "module_18345" /* 18345 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18308 = module_18308_mod;
if (!module_18308) {
  const obj = { default: module_18308 };
  let tmp3 = obj;
} else {
  tmp3 = module_18308;
}
module_18308 = tmp3;
let module_18345 = module_18345_mod;
if (!module_18345) {
  const obj2 = { default: module_18345 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18345;
}
module_18345 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function isTomorrow(arg0) {
  requiredArgs.default(1, arguments);
  return module_18345.default(arg0, module_18308.default(Date.now(), 1));
};
export default exports.default;