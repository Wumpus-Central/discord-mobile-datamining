// _runtime/18610_subHours.js
import module_18317_mod from "metro/18317__.js";
import requiredArgs_mod from "18311_requiredArgs.js";
import module_18309_mod from "metro/18309__.js";

let module_18317 = module_18317_mod;
if (!module_18317) {
  const obj = { default: module_18317 };
  let tmp3 = obj;
} else {
  tmp3 = module_18317;
}
module_18317 = tmp3;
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

export default function subHours(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18317.default(arg0, -module_18309.default(arg1));
};
export default exports.default;