// === Module 18402: startOfUTCISOWeekYear ===

// Module 18402 (startOfUTCISOWeekYear)
import module_18403_mod from "module_18403" /* 18403 */;
import startOfUTCISOWeek_mod from "startOfUTCISOWeek" /* 18401 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18403 = module_18403_mod;
if (!module_18403) {
  const obj = { default: module_18403 };
  let tmp3 = obj;
} else {
  tmp3 = module_18403;
}
module_18403 = tmp3;
let startOfUTCISOWeek = startOfUTCISOWeek_mod;
if (!startOfUTCISOWeek) {
  const obj2 = { default: startOfUTCISOWeek };
  let tmp5 = obj2;
} else {
  tmp5 = startOfUTCISOWeek;
}
startOfUTCISOWeek = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function startOfUTCISOWeekYear(arg0) {
  requiredArgs.default(1, arguments);
  const date = new Date(0);
  date.setUTCFullYear(module_18403.default(arg0), 0, 4);
  date.setUTCHours(0, 0, 0, 0);
  return startOfUTCISOWeek.default(date);
};
export default exports.default;