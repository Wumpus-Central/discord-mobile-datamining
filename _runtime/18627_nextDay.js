// _runtime/18627_nextDay.js
import module_18372_mod from "metro/18372__.js";
import module_18502_mod from "metro/18502__.js";
import requiredArgs_mod from "18375_requiredArgs.js";

let module_18372 = module_18372_mod;
if (!module_18372) {
  const obj = { default: module_18372 };
  let tmp3 = obj;
} else {
  tmp3 = module_18372;
}
module_18372 = tmp3;
let module_18502 = module_18502_mod;
if (!module_18502) {
  const obj2 = { default: module_18502 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18502;
}
module_18502 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function nextDay(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const diff = arg1 - module_18502.default(arg0);
  let sum = diff;
  if (diff <= 0) {
    sum = diff + 7;
  }
  return module_18372.default(arg0, sum);
};
export default exports.default;