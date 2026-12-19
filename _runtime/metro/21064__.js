// === Module 21064: ? ===

// Module 21064
import _mod21065 from "module_21065" /* 21065 */;
import capitalize from "capitalize" /* 21072 */;


export default _mod21065((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});