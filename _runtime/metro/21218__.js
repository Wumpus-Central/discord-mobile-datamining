// === Module 21218: ? ===

// Module 21218
import _mod21219 from "module_21219" /* 21219 */;
import capitalize from "capitalize" /* 21226 */;


export default _mod21219((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});