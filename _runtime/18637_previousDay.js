// === Module 18637: previousDay ===

// Module 18637 (previousDay)
import requiredArgs_mod from "requiredArgs" /* 18375 */;
import module_18502_mod from "module_18502" /* 18502 */;
import subDays_mod from "subDays" /* 18610 */;

let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj = { default: requiredArgs };
  let tmp3 = obj;
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;
let module_18502 = module_18502_mod;
if (!module_18502) {
  const obj2 = { default: module_18502 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18502;
}
module_18502 = tmp5;
let subDays = subDays_mod;
if (!subDays) {
  const obj3 = { default: subDays };
  let tmp7 = obj3;
} else {
  tmp7 = subDays;
}
subDays = tmp7;

export default function previousDay(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const diff = module_18502.default(arg0) - arg1;
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return subDays.default(arg0, sum);
};
export default exports.default;