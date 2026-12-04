// === Module 18415: differenceInCalendarQuarters ===

// Module 18415 (differenceInCalendarQuarters)
import module_18416_mod from "module_18416" /* 18416 */;
import _typeof_mod from "module_18374" /* 18374 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18416 = module_18416_mod;
if (!module_18416) {
  const obj = { default: module_18416 };
  let tmp3 = obj;
} else {
  tmp3 = module_18416;
}
module_18416 = tmp3;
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

export default function differenceInCalendarQuarters(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = _typeof.default(arg0);
  const defaultResult2 = _typeof.default(arg1);
  const fullYear = defaultResult1.getFullYear();
  const diff = fullYear - defaultResult2.getFullYear();
  return 4 * diff + (module_18416.default(defaultResult1) - module_18416.default(defaultResult2));
};
export default exports.default;