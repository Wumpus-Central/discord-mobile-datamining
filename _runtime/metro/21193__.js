// _runtime/metro/21193__.js
import _mod21194 from "21194__.js";
import capitalize from "../21201_capitalize.js";

export default _mod21194((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
