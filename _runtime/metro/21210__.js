// === Module 21210: ? ===

// Module 21210
import _mod21211 from "module_21211" /* 21211 */;
import capitalize from "capitalize" /* 21218 */;


export default _mod21211((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});