// === Module 21193: ? ===

// Module 21193
import _mod21194 from "module_21194" /* 21194 */;
import capitalize from "capitalize" /* 21201 */;


export default _mod21194((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});