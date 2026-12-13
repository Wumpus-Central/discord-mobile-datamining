// === Module 20842: ? ===

// Module 20842
import _mod20843 from "module_20843" /* 20843 */;
import capitalize from "capitalize" /* 20850 */;


export default _mod20843((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});