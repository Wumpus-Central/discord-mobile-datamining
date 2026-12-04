// _runtime/18639_previousDay.js
import requiredArgs_mod from "18377_requiredArgs.js";
import module_18504_mod from "metro/18504__.js";
import subDays_mod from "18612_subDays.js";

let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj = { default: requiredArgs };
  let tmp3 = obj;
} else {
  tmp3 = requiredArgs;
}
requiredArgs = tmp3;
let module_18504 = module_18504_mod;
if (!module_18504) {
  const obj2 = { default: module_18504 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18504;
}
module_18504 = tmp5;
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
  const diff = module_18504.default(arg0) - arg1;
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return subDays.default(arg0, sum);
};
export default exports.default;