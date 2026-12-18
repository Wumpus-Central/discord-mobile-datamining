// === Module 21105: ? ===

// Module 21105
import _mod21106 from "module_21106" /* 21106 */;
import capitalize from "capitalize" /* 21113 */;


export default _mod21106((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});