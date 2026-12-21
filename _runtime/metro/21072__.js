// _runtime/metro/21072__.js
import _mod21073 from "21073__.js";
import capitalize from "../21080_capitalize.js";

export default _mod21073((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
