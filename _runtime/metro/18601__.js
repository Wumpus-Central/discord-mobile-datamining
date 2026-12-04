// === Module 18601: ? ===

// Module 18601
import module_18587_mod from "module_18587" /* 18587 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18587 = module_18587_mod;
if (!module_18587) {
  const obj = { default: module_18587 };
  let tmp3 = obj;
} else {
  tmp3 = module_18587;
}
module_18587 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisWeek(arg0, arg1) {
  requiredArgs.default(1, arguments);
  return module_18587.default(arg0, Date.now(), arg1);
};
export default exports.default;