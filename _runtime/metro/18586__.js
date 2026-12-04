// _runtime/metro/18586__.js
import module_18587_mod from "18587__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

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

export default function isSameISOWeek(arg0, arg1) {
  requiredArgs.default(2, arguments);
  return module_18587.default(arg0, arg1, { weekStartsOn: 1 });
};
export default exports.default;