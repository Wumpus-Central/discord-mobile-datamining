// === Module 20583: ? ===

// Module 20583
import _mod20584 from "module_20584" /* 20584 */;
import capitalize from "capitalize" /* 20591 */;


export default _mod20584((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});