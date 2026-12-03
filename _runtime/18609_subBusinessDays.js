// _runtime/18609_subBusinessDays.js
import module_18313_mod from "metro/18313__.js";
import requiredArgs_mod from "18311_requiredArgs.js";
import module_18309_mod from "metro/18309__.js";

let module_18313 = module_18313_mod;
if (!module_18313) {
  const obj = { default: module_18313 };
  let tmp3 = obj;
} else {
  tmp3 = module_18313;
}
module_18313 = tmp3;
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

export default function subBusinessDays(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18313.default(arg0, -module_18309.default(arg1));
};
export default exports.default;