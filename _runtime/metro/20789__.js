// === Module 20789: ? ===

// Module 20789
import _mod20790 from "module_20790" /* 20790 */;
import capitalize from "capitalize" /* 20797 */;


export default _mod20790((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});