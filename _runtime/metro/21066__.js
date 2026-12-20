// === Module 21066: ? ===

// Module 21066
import _mod21067 from "module_21067" /* 21067 */;
import capitalize from "capitalize" /* 21074 */;


export default _mod21067((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});