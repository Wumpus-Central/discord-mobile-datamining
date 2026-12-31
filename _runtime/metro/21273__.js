// === Module 21273: ? ===

// Module 21273
import _mod21274 from "module_21274" /* 21274 */;
import capitalize from "capitalize" /* 21281 */;


export default _mod21274((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});