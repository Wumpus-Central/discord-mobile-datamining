// === Module 18612: subQuarters ===

// Module 18612 (subQuarters)
import module_18309_mod from "module_18309" /* 18309 */;
import module_18330_mod from "module_18330" /* 18330 */;
import requiredArgs_mod from "requiredArgs" /* 18311 */;

let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj = { default: module_18309 };
  let tmp3 = obj;
} else {
  tmp3 = module_18309;
}
module_18309 = tmp3;
let module_18330 = module_18330_mod;
if (!module_18330) {
  const obj2 = { default: module_18330 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18330;
}
module_18330 = tmp5;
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
  return module_18330.default(arg0, -module_18309.default(arg1));
};
export default exports.default;