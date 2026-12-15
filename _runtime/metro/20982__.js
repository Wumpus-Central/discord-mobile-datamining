// === Module 20982: ? ===

// Module 20982
import _mod20983 from "module_20983" /* 20983 */;
import capitalize from "capitalize" /* 20990 */;


export default _mod20983((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});