// _runtime/metro/21010__.js
import _mod21011 from "21011__.js";
import capitalize from "../21018_capitalize.js";

export default _mod21011((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
