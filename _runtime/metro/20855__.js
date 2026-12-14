// === Module 20855: ? ===

// Module 20855
import _mod20856 from "module_20856" /* 20856 */;
import capitalize from "capitalize" /* 20863 */;


export default _mod20856((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});