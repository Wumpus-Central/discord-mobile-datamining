// === Module 21072: ? ===

// Module 21072
import _mod21073 from "module_21073" /* 21073 */;
import capitalize from "capitalize" /* 21080 */;


export default _mod21073((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});