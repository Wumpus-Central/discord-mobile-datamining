// === Module 18383: ? ===

// Module 18383
import module_18373_mod from "module_18373" /* 18373 */;
import module_18384_mod from "module_18384" /* 18384 */;
import module_18388_mod from "module_18388" /* 18388 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let module_18384 = module_18384_mod;
if (!module_18384) {
  const obj2 = { default: module_18384 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18384;
}
module_18384 = tmp5;
let module_18388 = module_18388_mod;
if (!module_18388) {
  const obj3 = { default: module_18388 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18388;
}
module_18388 = tmp7;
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
  return module_18388.default(arg0, module_18384.default(arg0) + module_18373.default(arg1));
};
export default exports.default;