// === Module 21015: ? ===

// Module 21015
import _mod21016 from "module_21016" /* 21016 */;
import capitalize from "capitalize" /* 21023 */;


export default _mod21016((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});