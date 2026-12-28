// _runtime/metro/21218__.js
import _mod21219 from "21219__.js";
import capitalize from "../21226_capitalize.js";

export default _mod21219((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
