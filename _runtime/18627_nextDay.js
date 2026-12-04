// === Module 18627: nextDay ===

// Module 18627 (nextDay)
import module_18372_mod from "module_18372" /* 18372 */;
import module_18502_mod from "module_18502" /* 18502 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18372 = module_18372_mod;
if (!module_18372) {
  const obj = { default: module_18372 };
  let tmp3 = obj;
} else {
  tmp3 = module_18372;
}
module_18372 = tmp3;
let module_18502 = module_18502_mod;
if (!module_18502) {
  const obj2 = { default: module_18502 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18502;
}
module_18502 = tmp5;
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
  const diff = arg1 - module_18502.default(arg0);
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return module_18372.default(arg0, sum);
};
export default exports.default;