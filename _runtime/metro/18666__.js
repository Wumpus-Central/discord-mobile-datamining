// === Module 18666: ? ===

// Module 18666
import module_18522_mod from "module_18522" /* 18522 */;
import _typeof_mod from "module_18376" /* 18376 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import module_18375_mod from "module_18375" /* 18375 */;

let module_18522 = module_18522_mod;
if (!module_18522) {
  const obj = { default: module_18522 };
  let tmp3 = obj;
} else {
  tmp3 = module_18522;
}
module_18522 = tmp3;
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
let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj4 = { default: module_18375 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18375;
}
module_18375 = tmp9;

export default function setWeek(arg0, arg1, arg2) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const diff = module_18522.default(defaultResult1, arg2) - module_18375.default(arg1);
  defaultResult1.setDate(defaultResult1.getDate() - 7 * diff);
  return defaultResult1;
};
export default exports.default;