// === Module 18500: ? ===

// Module 18500
import _typeof_mod from "module_18374" /* 18374 */;
import module_18373_mod from "module_18373" /* 18373 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj2 = { default: module_18373 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18373;
}
module_18373 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function fromUnixTime(arg0) {
  requiredArgs.default(1, arguments);
  return _typeof.default(1000 * module_18373.default(arg0));
};
export default exports.default;