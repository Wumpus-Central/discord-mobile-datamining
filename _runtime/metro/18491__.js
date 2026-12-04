// === Module 18491: ? ===

// Module 18491
import module_18487_mod from "module_18487" /* 18487 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18487 = module_18487_mod;
if (!module_18487) {
  const obj = { default: module_18487 };
  let tmp3 = obj;
} else {
  tmp3 = module_18487;
}
module_18487 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function formatDistanceToNow(arg0, arg1) {
  requiredArgs.default(1, arguments);
  return module_18487.default(arg0, Date.now(), arg1);
};
export default exports.default;