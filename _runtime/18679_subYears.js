// === Module 18679: subYears ===

// Module 18679 (subYears)
import module_18373_mod from "module_18373" /* 18373 */;
import module_18397_mod from "module_18397" /* 18397 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let module_18397 = module_18397_mod;
if (!module_18397) {
  const obj2 = { default: module_18397 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18397;
}
module_18397 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function subYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18397.default(arg0, -module_18373.default(arg1));
};
export default exports.default;