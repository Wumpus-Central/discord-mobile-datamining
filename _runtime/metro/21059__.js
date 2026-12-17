// === Module 21059: ? ===

// Module 21059
import _mod21060 from "module_21060" /* 21060 */;
import capitalize from "capitalize" /* 21067 */;


export default _mod21060((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});