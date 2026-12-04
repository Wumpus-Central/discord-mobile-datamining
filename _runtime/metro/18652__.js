// === Module 18652: ? ===

// Module 18652
import module_18373_mod from "module_18373" /* 18373 */;
import _typeof_mod from "module_18374" /* 18374 */;
import module_18504_mod from "module_18504" /* 18504 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let module_18504 = module_18504_mod;
if (!module_18504) {
  const obj3 = { default: module_18504 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18504;
}
module_18504 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function setMonth(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const defaultResult2 = module_18373.default(arg1);
  const fullYear = defaultResult1.getFullYear();
  const date1 = new Date(0);
  date1.setFullYear(fullYear, defaultResult2, 15);
  date1.setHours(0, 0, 0, 0);
  defaultResult1.setMonth(defaultResult2, Math.min(defaultResult1.getDate(), module_18504.default(date1)));
  return defaultResult1;
};
export default exports.default;