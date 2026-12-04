// === Module 18664: ? ===

// Module 18664
import module_18520_mod from "module_18520" /* 18520 */;
import _typeof_mod from "module_18374" /* 18374 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;
import module_18373_mod from "module_18373" /* 18373 */;

let module_18520 = module_18520_mod;
if (!module_18520) {
  const obj = { default: module_18520 };
  let tmp3 = obj;
} else {
  tmp3 = module_18520;
}
module_18520 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;
let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj4 = { default: module_18373 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18373;
}
module_18373 = tmp9;

export default function setWeek(arg0, arg1, arg2) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const diff = module_18520.default(defaultResult1, arg2) - module_18373.default(arg1);
  defaultResult1.setDate(defaultResult1.getDate() - 7 * diff);
  return defaultResult1;
};
export default exports.default;