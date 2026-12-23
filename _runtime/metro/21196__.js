// === Module 21196: ? ===

// Module 21196
import _mod21197 from "module_21197" /* 21197 */;
import capitalize from "capitalize" /* 21204 */;


export default _mod21197((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});