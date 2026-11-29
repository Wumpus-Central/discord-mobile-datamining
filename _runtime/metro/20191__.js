// === Module 20191: ? ===

// Module 20191
import _mod20192 from "module_20192" /* 20192 */;
import capitalize from "capitalize" /* 20199 */;


export default _mod20192((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});