// _runtime/metro/21064__.js
import _mod21065 from "21065__.js";
import capitalize from "../21072_capitalize.js";

export default _mod21065((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
