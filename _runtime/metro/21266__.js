// === Module 21266: ? ===

// Module 21266
import _mod21267 from "module_21267" /* 21267 */;
import capitalize from "capitalize" /* 21274 */;


export default _mod21267((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});