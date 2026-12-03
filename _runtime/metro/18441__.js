// === Module 18441: ? ===

// Module 18441
import _typeof_mod from "module_18310" /* 18310 */;
import module_18442_mod from "module_18442" /* 18442 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let module_18442 = module_18442_mod;
if (!module_18442) {
  const obj2 = { default: module_18442 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18442;
}
module_18442 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function getDaysInYear(arg0) {
  requiredArgs.default(1, arguments);
  const defaultResult1 = _typeof.default(arg0);
  if ("Invalid Date" === String(date)) {
    return NaN;
  } else {
    let num = 365;
    if (module_18442.default(defaultResult1)) {
      num = 366;
    }
    return num;
  }
  date = new Date(defaultResult1);
};
export default exports.default;