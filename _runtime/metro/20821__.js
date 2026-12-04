// === Module 20821: ? ===

// Module 20821
import _mod20822 from "module_20822" /* 20822 */;
import capitalize from "capitalize" /* 20829 */;


export default _mod20822((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});