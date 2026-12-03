// _runtime/metro/20372__.js
import _mod20373 from "20373__.js";
import capitalize from "../20380_capitalize.js";

export default _mod20373((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
