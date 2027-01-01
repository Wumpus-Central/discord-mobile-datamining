// === Module 21279: ? ===

// Module 21279
import _mod21280 from "module_21280" /* 21280 */;
import capitalize from "capitalize" /* 21287 */;


export default _mod21280((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});