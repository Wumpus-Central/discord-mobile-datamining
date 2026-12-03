// === Module 18611: subMinutes ===

// Module 18611 (subMinutes)
import module_18329_mod from "module_18329" /* 18329 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;
import module_18309_mod from "module_18309" /* 18309 */;

let module_18329 = module_18329_mod;
if (!module_18329) {
  const obj = { default: module_18329 };
  let tmp3 = obj;
} else {
  tmp3 = module_18329;
}
module_18329 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;
let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj3 = { default: module_18309 };
  let tmp7 = obj3;
} else {
  tmp7 = module_18309;
}
module_18309 = tmp7;

export default function subMinutes(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18329.default(arg0, -module_18309.default(arg1));
};
export default exports.default;