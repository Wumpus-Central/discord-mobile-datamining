// === Module 18609: ? ===

// Module 18609
import module_18409_mod from "module_18409" /* 18409 */;
import subDays_mod from "subDays" /* 18610 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18409 = module_18409_mod;
if (!module_18409) {
  const obj = { default: module_18409 };
  let tmp3 = obj;
} else {
  tmp3 = module_18409;
}
module_18409 = tmp3;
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
  return module_18409.default(arg0, subDays.default(Date.now(), 1));
};
export default exports.default;