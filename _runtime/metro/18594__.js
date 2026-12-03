// === Module 18594: ? ===

// Module 18594
import module_18309_mod from "module_18309" /* 18309 */;
import _typeof_mod from "module_18310" /* 18310 */;
import module_18308_mod from "module_18308" /* 18308 */;
import module_18446_mod from "module_18446" /* 18446 */;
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
let module_18308 = module_18308_mod;
if (!module_18308) {
  const obj3 = { default: module_18308 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18308;
}
module_18308 = tmp7;
let module_18446 = module_18446_mod;
if (!module_18446) {
  const obj4 = { default: module_18446 };
  let tmp9 = obj4;
} else {
  tmp9 = module_18446;
}
module_18446 = tmp9;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj5 = { default: requiredArgs };
  let tmp11 = obj5;
} else {
  tmp11 = requiredArgs;
}
requiredArgs = tmp11;

export default function setISODay(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  return module_18308.default(defaultResult1, module_18309.default(arg1) - module_18446.default(defaultResult1));
};
export default exports.default;