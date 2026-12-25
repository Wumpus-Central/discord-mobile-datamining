// _runtime/metro/21211__.js
import _mod21212 from "21212__.js";
import capitalize from "../21219_capitalize.js";

export default _mod21212((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
