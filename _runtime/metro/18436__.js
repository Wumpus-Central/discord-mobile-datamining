// === Module 18436: ? ===

// Module 18436
import _typeof_mod from "module_18310" /* 18310 */;
import module_18309_mod from "module_18309" /* 18309 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj2 = { default: module_18309 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18309;
}
module_18309 = tmp5;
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
  return _typeof.default(1000 * module_18309.default(arg0));
};
export default exports.default;