// _runtime/metro/20583__.js
import _mod20584 from "20584__.js";
import capitalize from "../20591_capitalize.js";

export default _mod20584((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
