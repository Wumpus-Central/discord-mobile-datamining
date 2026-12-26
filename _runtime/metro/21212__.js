// === Module 21212: ? ===

// Module 21212
import _mod21213 from "module_21213" /* 21213 */;
import capitalize from "capitalize" /* 21220 */;


export default _mod21213((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});