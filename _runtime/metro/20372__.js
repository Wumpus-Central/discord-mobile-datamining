// === Module 20372: ? ===

// Module 20372
import _mod20373 from "module_20373" /* 20373 */;
import capitalize from "capitalize" /* 20380 */;


export default _mod20373((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});