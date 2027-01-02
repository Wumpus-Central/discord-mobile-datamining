// _runtime/metro/21292__.js
import _mod21293 from "21293__.js";
import capitalize from "../21300_capitalize.js";

export default _mod21293((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
