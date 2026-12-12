// === Module 20834: ? ===

// Module 20834
import _mod20835 from "module_20835" /* 20835 */;
import capitalize from "capitalize" /* 20842 */;


export default _mod20835((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});