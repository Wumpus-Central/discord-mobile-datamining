// === Module 18629: nextDay ===

// Module 18629 (nextDay)
import module_18374_mod from "module_18374" /* 18374 */;
import module_18504_mod from "module_18504" /* 18504 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18374 = module_18374_mod;
if (!module_18374) {
  const obj = { default: module_18374 };
  let tmp3 = obj;
} else {
  tmp3 = module_18374;
}
module_18374 = tmp3;
let module_18504 = module_18504_mod;
if (!module_18504) {
  const obj2 = { default: module_18504 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18504;
}
module_18504 = tmp5;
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
  const diff = arg1 - module_18504.default(arg0);
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return module_18374.default(arg0, sum);
};
export default exports.default;