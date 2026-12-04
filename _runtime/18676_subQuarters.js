// === Module 18676: subQuarters ===

// Module 18676 (subQuarters)
import module_18373_mod from "module_18373" /* 18373 */;
import module_18394_mod from "module_18394" /* 18394 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let module_18394 = module_18394_mod;
if (!module_18394) {
  const obj2 = { default: module_18394 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18394;
}
module_18394 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function subQuarters(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18394.default(arg0, -module_18373.default(arg1));
};
export default exports.default;