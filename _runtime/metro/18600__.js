// _runtime/metro/18600__.js
import module_18592_mod from "18592__.js";
import requiredArgs_mod from "../18375_requiredArgs.js";

let module_18592 = module_18592_mod;
if (!module_18592) {
  const obj = { default: module_18592 };
  let tmp3 = obj;
} else {
  tmp3 = module_18592;
}
module_18592 = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj2 = { default: requiredArgs };
  let tmp5 = obj2;
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function isThisSecond(arg0) {
  requiredArgs.default(1, arguments);
  return module_18592.default(Date.now(), arg0);
};
export default exports.default;