// === Module 20814: ? ===

// Module 20814
import _mod20815 from "module_20815" /* 20815 */;
import capitalize from "capitalize" /* 20822 */;


export default _mod20815((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});