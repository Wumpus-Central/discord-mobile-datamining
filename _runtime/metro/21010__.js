// === Module 21010: ? ===

// Module 21010
import _mod21011 from "module_21011" /* 21011 */;
import capitalize from "capitalize" /* 21018 */;


export default _mod21011((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});