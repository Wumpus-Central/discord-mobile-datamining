// === Module 20585: ? ===

// Module 20585
import _mod20586 from "module_20586" /* 20586 */;
import capitalize from "capitalize" /* 20593 */;


export default _mod20586((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});