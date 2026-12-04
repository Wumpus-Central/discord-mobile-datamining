// === Module 18677: subSeconds ===

// Module 18677 (subSeconds)
import module_18373_mod from "module_18373" /* 18373 */;
import module_18395_mod from "module_18395" /* 18395 */;
import requiredArgs_mod from "requiredArgs" /* 18375 */;

let module_18373 = module_18373_mod;
if (!module_18373) {
  const obj = { default: module_18373 };
  let tmp3 = obj;
} else {
  tmp3 = module_18373;
}
module_18373 = tmp3;
let module_18395 = module_18395_mod;
if (!module_18395) {
  const obj2 = { default: module_18395 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18395;
}
module_18395 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function subSeconds(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18395.default(arg0, -module_18373.default(arg1));
};
export default exports.default;