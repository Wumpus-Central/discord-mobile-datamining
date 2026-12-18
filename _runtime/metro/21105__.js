// _runtime/metro/21105__.js
import _mod21106 from "21106__.js";
import capitalize from "../21113_capitalize.js";

export default _mod21106((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
