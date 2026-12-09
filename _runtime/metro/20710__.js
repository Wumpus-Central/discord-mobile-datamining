// === Module 20710: ? ===

// Module 20710
import _mod20711 from "module_20711" /* 20711 */;
import capitalize from "capitalize" /* 20718 */;


export default _mod20711((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});