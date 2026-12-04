// _runtime/metro/18494__.js
import module_18492_mod from "18492__.js";
import requiredArgs_mod from "../18377_requiredArgs.js";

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