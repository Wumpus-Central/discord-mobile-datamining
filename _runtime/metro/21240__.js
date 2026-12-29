// === Module 21240: ? ===

// Module 21240
import _mod21241 from "module_21241" /* 21241 */;
import capitalize from "capitalize" /* 21248 */;


export default _mod21241((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});