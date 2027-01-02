// === Module 21292: ? ===

// Module 21292
import _mod21293 from "module_21293" /* 21293 */;
import capitalize from "capitalize" /* 21300 */;


export default _mod21293((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});