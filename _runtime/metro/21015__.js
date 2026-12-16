// _runtime/metro/21015__.js
import _mod21016 from "21016__.js";
import capitalize from "../21023_capitalize.js";

export default _mod21016((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
