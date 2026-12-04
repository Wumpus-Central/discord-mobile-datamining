// === Module 18389: startOfISOWeekYear ===

// Module 18389 (startOfISOWeekYear)
import module_18384_mod from "module_18384" /* 18384 */;
import startOfISOWeek_mod from "startOfISOWeek" /* 18385 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18384 = module_18384_mod;
if (!module_18384) {
  const obj = { default: module_18384 };
  let tmp3 = obj;
} else {
  tmp3 = module_18384;
}
module_18384 = tmp3;
let startOfISOWeek = startOfISOWeek_mod;
if (!startOfISOWeek) {
  const obj2 = { default: startOfISOWeek };
  let tmp5 = obj2;
} else {
  tmp5 = startOfISOWeek;
}
startOfISOWeek = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function startOfISOWeekYear(arg0) {
  requiredArgs.default(1, arguments);
  const date = new Date(0);
  date.setFullYear(module_18384.default(arg0), 0, 4);
  date.setHours(0, 0, 0, 0);
  return startOfISOWeek.default(date);
};
export default exports.default;