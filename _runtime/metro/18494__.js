// === Module 18494: ? ===

// Module 18494
import module_18492_mod from "module_18492" /* 18492 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let module_18492 = module_18492_mod;
if (!module_18492) {
  const obj = { default: module_18492 };
  let tmp3 = obj;
} else {
  tmp3 = module_18492;
}
module_18492 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function formatDistanceToNowStrict(arg0, arg1) {
  requiredArgs.default(1, arguments);
  return module_18492.default(arg0, Date.now(), arg1);
};
export default exports.default;