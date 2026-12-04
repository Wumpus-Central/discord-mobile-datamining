// === Module 18662: ? ===

// Module 18662
import module_18373_mod from "module_18373" /* 18373 */;
import _typeof_mod from "module_18374" /* 18374 */;
import module_18652_mod from "module_18652" /* 18652 */;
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
let module_18652 = module_18652_mod;
if (!module_18652) {
  const obj3 = { default: module_18652 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18652;
}
module_18652 = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj4 = { default: requiredArgs };
  let tmp9 = obj4;
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;

export default function setQuarter(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const diff = module_18373.default(arg1) - (Math.floor(defaultResult1.getMonth() / 3) + 1);
  return module_18652.default(defaultResult1, defaultResult1.getMonth() + 3 * diff);
};
export default exports.default;