// === Module 21211: ? ===

// Module 21211
import _mod21212 from "module_21212" /* 21212 */;
import capitalize from "capitalize" /* 21219 */;


export default _mod21212((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});