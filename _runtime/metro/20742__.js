// === Module 20742: ? ===

// Module 20742
import _mod20743 from "module_20743" /* 20743 */;
import capitalize from "capitalize" /* 20750 */;


export default _mod20743((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});