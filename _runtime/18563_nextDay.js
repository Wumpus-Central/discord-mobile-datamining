// === Module 18563: nextDay ===

// Module 18563 (nextDay)
import module_18308_mod from "module_18308" /* 18308 */;
import module_18438_mod from "module_18438" /* 18438 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18308 = module_18308_mod;
if (!module_18308) {
  const obj = { default: module_18308 };
  let tmp3 = obj;
} else {
  tmp3 = module_18308;
}
module_18308 = tmp3;
let module_18438 = module_18438_mod;
if (!module_18438) {
  const obj2 = { default: module_18438 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18438;
}
module_18438 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function nextDay(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const diff = arg1 - module_18438.default(arg0);
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return module_18308.default(arg0, sum);
};
export default exports.default;