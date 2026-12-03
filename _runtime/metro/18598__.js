// === Module 18598: ? ===

// Module 18598
import module_18309_mod from "module_18309" /* 18309 */;
import _typeof_mod from "module_18310" /* 18310 */;
import module_18588_mod from "module_18588" /* 18588 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let _typeof = _typeof_mod;
if (!_typeof) {
  const obj2 = { default: _typeof };
  let tmp5 = obj2;
} else {
  tmp5 = _typeof;
}
_typeof = tmp5;
let module_18588 = module_18588_mod;
if (!module_18588) {
  const obj3 = { default: module_18588 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18588;
}
module_18588 = tmp7;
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
  const diff = module_18309.default(arg1) - (Math.floor(defaultResult1.getMonth() / 3) + 1);
  return module_18588.default(defaultResult1, defaultResult1.getMonth() + 3 * diff);
};
export default exports.default;