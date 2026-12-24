// _runtime/metro/21210__.js
import _mod21211 from "21211__.js";
import capitalize from "../21218_capitalize.js";

export default _mod21211((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
