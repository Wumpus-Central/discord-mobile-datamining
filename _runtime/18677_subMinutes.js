// === Module 18677: subMinutes ===

// Module 18677 (subMinutes)
import module_18395_mod from "module_18395" /* 18395 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import module_18375_mod from "module_18375" /* 18375 */;

let module_18395 = module_18395_mod;
if (!module_18395) {
  const obj = { default: module_18395 };
  let tmp3 = obj;
} else {
  tmp3 = module_18395;
}
module_18395 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let module_18375 = module_18375_mod;
if (!module_18375) {
  const obj3 = { default: module_18375 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18375;
}
module_18375 = tmp7;

export default function subMinutes(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18395.default(arg0, -module_18375.default(arg1));
};
export default exports.default;