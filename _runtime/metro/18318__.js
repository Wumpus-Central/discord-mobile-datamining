// === Module 18318: ? ===

// Module 18318
import module_18309_mod from "module_18309" /* 18309 */;
import _typeof_mod from "module_18310" /* 18310 */;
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
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function addMilliseconds(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const time = _typeof.default(arg0).getTime();
  const defaultResult1 = _typeof.default(arg0);
  return new Date(time + module_18309.default(arg1));
};
export default exports.default;