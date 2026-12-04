// === Module 18385: ? ===

// Module 18385
import module_18375_mod from "module_18375" /* 18375 */;
import module_18386_mod from "module_18386" /* 18386 */;
import module_18390_mod from "module_18390" /* 18390 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj = { default: module_18375 };
  let tmp3 = obj;
} else {
  tmp3 = module_18375;
}
module_18375 = tmp3;
let module_18386 = module_18386_mod;
if (!module_18386) {
  const obj2 = { default: module_18386 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18386;
}
module_18386 = tmp5;
let module_18390 = module_18390_mod;
if (!module_18390) {
  const obj3 = { default: module_18390 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18390;
}
module_18390 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function addISOWeekYears(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18390.default(arg0, module_18386.default(arg0) + module_18375.default(arg1));
};
export default exports.default;