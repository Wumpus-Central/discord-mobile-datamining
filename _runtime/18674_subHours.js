// === Module 18674: subHours ===

// Module 18674 (subHours)
import module_18381_mod from "module_18381" /* 18381 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;
import module_18373_mod from "module_18373" /* 18373 */;

let module_18381 = module_18381_mod;
if (!module_18381) {
  const obj = { default: module_18381 };
  let tmp3 = obj;
} else {
  tmp3 = module_18381;
}
module_18381 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj3 = { default: module_18373 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18373;
}
module_18373 = tmp7;

export default function subHours(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18381.default(arg0, -module_18373.default(arg1));
};
export default exports.default;