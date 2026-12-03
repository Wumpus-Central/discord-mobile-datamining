// _runtime/metro/18436__.js
import _typeof_mod from "18310__.js";
import module_18309_mod from "18309__.js";
import requiredArgs_mod from "../18311_requiredArgs.js";

let _typeof = _typeof_mod;
if (!_typeof) {
  const obj = { default: _typeof };
  let tmp3 = obj;
} else {
  tmp3 = _typeof;
}
_typeof = tmp3;
let module_18309 = module_18309_mod;
if (!module_18309) {
  const obj2 = { default: module_18309 };
  let tmp5 = obj2;
} else {
  tmp5 = module_18309;
}
module_18309 = tmp5;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  const obj3 = { default: requiredArgs };
  let tmp7 = obj3;
} else {
  tmp7 = requiredArgs;
}
requiredArgs = tmp7;

export default function fromUnixTime(arg0) {
  requiredArgs.default(1, arguments);
  return _typeof.default(1000 * module_18309.default(arg0));
};
export default exports.default;