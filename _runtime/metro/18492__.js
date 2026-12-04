// === Module 18492: ? ===

// Module 18492
import module_18490_mod from "module_18490" /* 18490 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18490 = module_18490_mod;
if (!module_18490) {
  const obj = { default: module_18490 };
  let tmp3 = obj;
} else {
  tmp3 = module_18490;
}
module_18490 = tmp3;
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
  return module_18490.default(arg0, Date.now(), arg1);
};
export default exports.default;