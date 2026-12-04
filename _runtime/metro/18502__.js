// === Module 18502: ? ===

// Module 18502
import _typeof_mod from "module_18376" /* 18376 */;
import module_18375_mod from "module_18375" /* 18375 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj2 = { default: module_18375 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18375;
}
module_18375 = tmp5;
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
  return _typeof.default(1000 * module_18375.default(arg0));
};
export default exports.default;