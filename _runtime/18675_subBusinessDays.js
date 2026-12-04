// === Module 18675: subBusinessDays ===

// Module 18675 (subBusinessDays)
import module_18379_mod from "module_18379" /* 18379 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import module_18375_mod from "module_18375" /* 18375 */;

let module_18379 = module_18379_mod;
if (!module_18379) {
  const obj = { default: module_18379 };
  let tmp3 = obj;
} else {
  tmp3 = module_18379;
}
module_18379 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj3 = { default: module_18375 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18375;
}
module_18375 = tmp7;

export default function subBusinessDays(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18379.default(arg0, -module_18375.default(arg1));
};
export default exports.default;