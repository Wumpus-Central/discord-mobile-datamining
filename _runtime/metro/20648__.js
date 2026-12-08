// === Module 20648: ? ===

// Module 20648
import _mod20649 from "module_20649" /* 20649 */;
import capitalize from "capitalize" /* 20656 */;


export default _mod20649((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});