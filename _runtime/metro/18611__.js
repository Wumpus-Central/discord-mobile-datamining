// === Module 18611: ? ===

// Module 18611
import module_18411_mod from "module_18411" /* 18411 */;
import subDays_mod from "subDays" /* 18612 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18411 = module_18411_mod;
if (!module_18411) {
  const obj = { default: module_18411 };
  let tmp3 = obj;
} else {
  tmp3 = module_18411;
}
module_18411 = tmp3;
let subDays = subDays_mod;
if (!subDays) {
  const obj2 = { default: subDays };
  let tmp5 = obj2;
} else {
  tmp5 = subDays;
}
subDays = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function isYesterday(arg0) {
  requiredArgs.default(1, arguments);
  return module_18411.default(arg0, subDays.default(Date.now(), 1));
};
export default exports.default;